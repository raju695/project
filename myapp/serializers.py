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
        fields = ['id', 'name', 'roll_number', 'phone_number', 'email', 'gender', 'department', 'password']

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