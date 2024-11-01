from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import check_password
from .models import *

User = get_user_model()

class AdminLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        email = data.get('email')
        password = data.get('password')
        user = User.objects.filter(email=email).first()
        
        if user is None :
            raise serializers.ValidationError('Invalid credentials or not a superuser.')
        
        if not user.check_password(password):
            raise serializers.ValidationError('Invalid credentials.')
        
        return {'user': user}

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['id', 'name', 'student_id', 'phone_number', 'email', 'gender', 'department', 'password']

class UserLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        email = data.get('email')
        password = data.get('password')
        
        try:
            user = UserProfile.objects.get(email=email)
        except UserProfile.DoesNotExist:
            raise serializers.ValidationError("Invalid email or password.")

        if not check_password(password, user.password):
            raise serializers.ValidationError("Invalid email or password.")

        return {'user': user, 'email': email}

class OTPSerializer(serializers.Serializer):
    otp = serializers.CharField(max_length=6)

    def validate(self, data):
        otp_code = data.get('otp')
        otp_instance = OTP.objects.filter(otp=otp_code).first()

        if otp_instance is None:
            raise serializers.ValidationError("Invalid OTP.")
        
        if not otp_instance.is_valid():
            raise serializers.ValidationError("OTP is expired or already verified.")
        
        return {'otp_instance': otp_instance}

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = ['sno', 'author', 'book_id', 'book_name', 'count', 'department', 'actions']

    def create(self, validated_data):
        return Book.objects.create(**validated_data)
    


class IssueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Issue
        fields = ['sno', 'student_id', 'book_id', 'issued_date', 'return_date', 'department', 'status', 'actions']

    def create(self, validated_data):
        # Set issued_date to the current time if not provided
        issued_date = validated_data.get('issued_date', timezone.now())

        # Set return_date 15 days after issued_date
        validated_data['return_date'] = issued_date + timedelta(days=15)

        # Create the issued book instance with the modified validated_data
        return Issue.objects.create(**validated_data)
    
# def validate_book_id(self, value):
#         # Check if a book with the provided book_id exists
#         book_instance = Book.objects.filter(book_id=value).first()
        
#         if not book_instance:
#             raise serializers.ValidationError("The book does not exist in the inventory.")
        
#         # Get the department from the initial data
#         expected_department = self.initial_data.get('department')
        
#         # Ensure the department is provided
#         if not expected_department:
#             raise serializers.ValidationError("Department must be provided.")

#         # Check if the book's department matches the expected department
#         if book_instance.department != expected_department:
#             raise serializers.ValidationError("The book does not belong to the specified department.")
        
#         return value
# def create(self, validated_data):
#         # Set the issued_date to the current date and time
#         validated_data['issued_date'] = timezone.now()
#         return super().create(validated_data)

