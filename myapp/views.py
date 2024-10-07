from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from rest_framework_simplejwt.tokens import RefreshToken
import random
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

            if user.is_active and user.is_staff and user.is_superuser:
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
                    return Response({
                        'message': 'OTP sent to your email.',
                        'redirect_url': '/verify-admin-otp/'  # URL to OTP verification page
                    }, status=status.HTTP_200_OK)
                except Exception as e:
                    logger.error(f'Error sending OTP email: {str(e)}')
                    return Response({'message': 'Error sending OTP.', 'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            else:
                return Response({'message': 'User is not active, staff, or superuser.'}, status=status.HTTP_403_FORBIDDEN)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdminVerifyOTPView(APIView):
    def post(self, request):
        serializer = OTPSerializer(data=request.data)
        if serializer.is_valid():
            otp_instance = serializer.validated_data['otp_instance']
            otp_instance.is_verified = True
            otp_instance.save()

            user = otp_instance.user
            return Response({
                'message': 'Admin login successful',
                'redirect_url': '/admin-dashboard/'  # URL to redirect to admin dashboard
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
            if user and user.is_superuser:  # Check if user exists and is a superuser
                otp = str(random.randint(100000, 999999))  # Generate a new OTP

                # Delete any existing OTPs for the user
                OTP.objects.filter(user=user).delete()
                OTP.objects.create(user=user, otp=otp)  # Save the new OTP

                try:
                    # Send OTP via email
                    send_mail(
                        'Your OTP Code',
                        f'Your new OTP code is {otp}.',
                        'your_email@gmail.com',  # Replace with your sending email
                        [user.email],
                        fail_silently=False,
                    )
                    return Response({'message': 'New OTP sent to your email.'}, status=status.HTTP_200_OK)
                except Exception as e:
                    logger.error(f'Error sending email: {str(e)}')  # Log the error for investigation
                    return Response({'message': 'Error sending email.', 'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            else:
                return Response({'message': 'User not found or not authorized.'}, status=status.HTTP_404_NOT_FOUND)
        else:
            return Response({'message': 'Email is required.'}, status=status.HTTP_400_BAD_REQUEST)