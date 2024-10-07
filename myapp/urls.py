from django.urls import path
from .views import *

urlpatterns = [
    # Admin Login and OTP paths
    path('admin-login/', AdminLoginView.as_view(), name='admin_login'),
    path('verify-admin-otp/', AdminVerifyOTPView.as_view(), name='verify_admin_otp'),
    path('resend-admin-otp/', AdminResendOTPView.as_view(), name='resend_admin_otp'),

    # User Registration, Login, and OTP paths
    path('register-user/', RegisterUserView.as_view(), name='register_user'),
    path('user-login/', UserLoginView.as_view(), name='user_login'),
    path('verify-user-otp/', VerifyOTPView.as_view(), name='verify_user_otp'),
    path('resend-user-otp/', ResendOTPView.as_view(), name='resend_user_otp'),
]
