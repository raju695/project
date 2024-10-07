from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
import datetime
from django.contrib.auth.hashers import make_password

# Get the User model (can be the default or a custom one)
User = get_user_model()

class OTP(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    otp = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    is_verified = models.BooleanField(default=False)

    def is_valid(self):
        return not self.is_verified and (timezone.now() - self.created_at) < datetime.timedelta(minutes=1)

    def __str__(self):
        return f"OTP for {self.user.email} - {self.otp}"

class UserProfile(models.Model):
    name = models.CharField(max_length=100)
    roll_number = models.CharField(max_length=20, unique=True)
    phone_number = models.CharField(max_length=15)
    email = models.EmailField(unique=True)
    gender = models.CharField(max_length=10)
    department = models.CharField(max_length=50)
    password = models.CharField(max_length=128)

    def save(self, *args, **kwargs):
        if not self.pk:
            self.password = make_password(self.password)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name
