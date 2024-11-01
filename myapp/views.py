from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from rest_framework_simplejwt.tokens import RefreshToken
import random
from rest_framework import generics, permissions
from django.conf import settings
import logging
from .serializers import *
from .models import *

User = get_user_model()
logger = logging.getLogger(__name__)

# ------------------- Admin Login and OTP -------------------

class AdminLoginView(APIView):
    def post(self, request):
        serializer = AdminLoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data['user']
            logger.info(f'Login attempt for user: {user.email}')  # Log login attempt

            if user.is_active:
                if user.is_staff:
                    otp = str(random.randint(1000, 9999))
                    OTP.objects.filter(user=user).delete()
                    OTP.objects.create(user=user, otp=otp)

                    try:
                        send_mail(
                            'Your OTP Code',
                            f'Your OTP code is {otp}.',
                            'bodduraju880@gmail.com',  # Replace with your sending email
                            [user.email],
                            fail_silently=False,
                        )
                        return Response({
                            'message': 'OTP sent to your email.',
                            'redirect_url': '/verify-admin-otp/'  # URL to OTP verification page
                        }, status=status.HTTP_200_OK)
                    except Exception as e:
                        logger.error(f'Error sending OTP email: {str(e)}')
                        return Response({'message': 'Error sending OTP.', 'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
                else:
                    logger.info('User is not staff.')  # Log if user is not staff
                    return Response({'message': 'User is not staff.'}, status=status.HTTP_403_FORBIDDEN)
            else:
                logger.info('User is not active.')  # Log if user is not active
                return Response({'message': 'User is not active.'}, status=status.HTTP_403_FORBIDDEN)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AdminVerifyOTPView(APIView):
    def post(self, request):
        serializer = OTPSerializer(data=request.data)
        
        if serializer.is_valid():
            otp_instance = serializer.validated_data['otp_instance']
            input_otp = serializer.validated_data['otp']

            if otp_instance.is_verified:
                return Response({'error': 'This OTP has already been verified.'}, status=status.HTTP_400_BAD_REQUEST)

            if otp_instance.otp != input_otp:
                return Response({'error': 'Incorrect OTP. Please try again.'}, status=status.HTTP_400_BAD_REQUEST)

            otp_instance.is_verified = True
            otp_instance.save()

            user = otp_instance.user
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'message': 'Admin login successful',
                'redirect_url': '/admin-dashboard/'
            }, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AdminResendOTPView(APIView):
    def post(self, request):
        email = request.data.get('email')

        if email:
            user = User.objects.filter(email=email).first()
            if user and user.is_superuser:
                otp = str(random.randint(1000, 9999))
                OTP.objects.filter(user=user).delete()
                OTP.objects.create(user=user, otp=otp)

                try:
                    send_mail(
                        'Your OTP Code',
                        f'Your OTP code is {otp}.',
                        'bodduraju460@gmail.com',  # Replace with your sending email
                        [user.email],
                        fail_silently=False,
                    )
                    return Response({'message': 'New OTP sent to your email.'}, status=status.HTTP_200_OK)
                except Exception as e:
                    logger.error(f'Error sending OTP email: {str(e)}')
                    return Response({'message': 'Error sending OTP.', 'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            else:
                return Response({'message': 'User not found or not a superuser.'}, status=status.HTTP_404_NOT_FOUND)

        return Response({'message': 'Email is required.'}, status=status.HTTP_400_BAD_REQUEST)


# ------------------- User Registration and OTP -------------------

class RegisterUserView(APIView):
    def post(self, request):
        username = request.data.get('name')
        email = request.data.get('email')
        password = request.data.get('password')
        
        # Create the serializer instance
        serializer = UserProfileSerializer(data=request.data)

        if serializer.is_valid():
            try:
                # Create user using Django's User model
                user = User.objects.create_user(
                    username=username,
                    email=email,
                    password=password,
                )
                user.is_staff = False
                user.is_superuser = False
                user.save()

                # Save the user profile via the serializer if needed
                serializer.save()  # Assuming the serializer handles the profile

                return Response({"message": "User registered successfully.", "user_id": user.id}, status=status.HTTP_201_CREATED)

            except Exception as e:
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserLoginView(APIView):
    def post(self, request):
        serializer1 = AdminLoginSerializer(data=request.data) 

        if serializer1.is_valid():
            user = serializer1.validated_data['user']
            user_id = user.id
            
            # Log the successful login attempt
            logger.info(f'Successful login attempt for user ID: {user_id}')
            
            # Check if the user is active and is not an admin
            if user.is_active and not user.is_staff and not user.is_superuser:
                # Generate a random OTP
                otp = str(random.randint(1000, 9999))

                # Clean up old OTP entries for this user
                OTP.objects.filter(user=user).delete()
                OTP.objects.create(user=user, otp=otp)

                # Attempt to send the OTP via email
                try:
                    send_mail(
                        'Your OTP Code',
                        f'Your OTP code is {otp}.',
                        'bodduraju460@gmail.com',  # Replace with your sending email
                        [user.email],
                        fail_silently=False,
                    )
                    return Response({
                        'message': 'User login successful. OTP sent to email.',
                    }, status=status.HTTP_200_OK)
                except Exception as e:
                    logger.error(f'Error sending OTP email: {str(e)}')
                    return Response({'message': 'Error sending OTP.', 'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            else:
                return Response({'message': 'User is either inactive or is an admin.'}, status=status.HTTP_403_FORBIDDEN)

        # Return errors if the serializer is not valid
        return Response(serializer1.errors, status=status.HTTP_400_BAD_REQUEST)



class VerifyOTPView(APIView):
    def post(self, request):
        serializer = OTPSerializer(data=request.data)
        if serializer.is_valid():
            otp_instance = serializer.validated_data['otp_instance']
            otp_instance.is_verified = True
            otp_instance.save()

            user = otp_instance.user
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ResendOTPView(APIView):
    def post(self, request):
        email = request.data.get('email')  # Get the email from the request data

        if email:
            user = User.objects.filter(email=email).first()  # Find the user by email
            if user:  # Check if user exists (removed is_superuser condition)
                otp = str(random.randint(1000, 9999))  # Generate a new OTP

                # Delete any existing OTPs for the user
                OTP.objects.filter(user=user).delete()
                OTP.objects.create(user=user, otp=otp)  # Save the new OTP

                try:
                    # Send OTP via email
                    send_mail(
                        'Your OTP Code',
                        f'Your new OTP code is {otp}.',
                        'bodduraju460@gmail.com',  # Replace with your sending email
                        [user.email],
                        fail_silently=False,
                    )
                    logger.info(f'OTP sent to {user.email}')  # Log for confirmation
                    return Response({'message': 'New OTP sent to your email.'}, status=status.HTTP_200_OK)
                except Exception as e:
                    logger.error(f'Error sending email: {str(e)}')  # Log the error for investigation
                    return Response({'message': 'Error sending email.', 'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            else:
                logger.warning(f'No user found for email: {email}')  # Log if user not found
                return Response({'message': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)
        else:
            logger.warning('Email is missing from request.')  # Log missing email
            return Response({'message': 'Email is required.'}, status=status.HTTP_400_BAD_REQUEST)


class BookListCreateView(generics.ListCreateAPIView):
    queryset = Book.objects.all()
    serializer_class = BookSerializer


class BookDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Book.objects.all()
    serializer_class = BookSerializer

 

# List all issues or create a new issue
class IssueListCreateView(generics.ListCreateAPIView):
    queryset = Issue.objects.all()
    serializer_class = IssueSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

# Retrieve, update, or delete an issue by its ID
class IssueDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Issue.objects.all()
    serializer_class = IssueSerializer