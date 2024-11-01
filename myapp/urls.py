from django.urls import path
from .views import *

urlpatterns = [
    # Admin Login and OTP paths
    path('admin-login/', AdminLoginView.as_view(), name='admin_login'),
    path('verify-otp/', VerifyOTPView.as_view(), name='verify_admin_otp'),
    path('resend-otp/', ResendOTPView.as_view(), name='resend_admin_otp'),

    # User Registration, Login, and OTP paths
    path('register-user/', RegisterUserView.as_view(), name='register_user'),
    path('user-login/', UserLoginView.as_view(), name='user_login'),
    path('verify-otp/', VerifyOTPView.as_view(), name='verify_user_otp'),
    path('resend-otp/', ResendOTPView.as_view(), name='resend_user_otp'),

    # ADMIN DASHBOARD
    path('books/', BookListCreateView.as_view(), name='book_list_create'),
    path('books/<int:pk>/', BookDetailView.as_view(), name='book_detail'),
    path('issues/', IssueListCreateView.as_view(), name='issue_list_create'),
    path('issues/<int:pk>/', IssueDetailView.as_view(), name='issue_detail'),
]
