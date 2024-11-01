from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from datetime import timedelta
from django.utils import timezone
import datetime
from django.contrib.auth.hashers import make_password

# Get the User model (can be the default or a custom one)
User = get_user_model()

class OTP(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    otp = models.CharField(max_length=4)
    created_at = models.DateTimeField(auto_now_add=True)
    is_verified = models.BooleanField(default=False)

    def is_valid(self):
        return not self.is_verified and (timezone.now() - self.created_at) < datetime.timedelta(minutes=1)

    def __str__(self):
        return f"OTP for {self.user.email} - {self.otp}"

class UserProfile(models.Model):
    name = models.CharField(max_length=100)
    student_id = models.CharField(max_length=20, unique=True)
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



class Book(models.Model):
    sno = models.AutoField(primary_key=True)  # Unique ID for each book
    author = models.CharField(max_length=255)
    book_id = models.CharField(max_length=50, unique=True)  # Unique book identifier
    book_name = models.CharField(max_length=255)  # Name of the book
    count = models.PositiveIntegerField(default=1)  # Count of available copies
    department = models.CharField(max_length=100)  # Department associated with the book
    actions = models.TextField(null=True, blank=True)

    def __str__(self):
        return self.book_name 


class Issue(models.Model):
    sno = models.AutoField(primary_key=True)
    student_id = models.CharField(max_length=100)  # Use CharField for student ID
    book_id = models.CharField(max_length=100) 
    issued_date = models.DateTimeField(default=timezone.now)
    return_date = models.DateTimeField(blank=True, null=True)  # Optional initially
    department = models.CharField(max_length=50)
    status = models.CharField(max_length=20, default="issued")
    actions = models.TextField(blank=True, null=True)

    def save(self, *args, **kwargs):
        # Automatically set return_date to 15 days after issued_date if it's not set
        if not self.return_date:
            self.return_date = self.issued_date + timedelta(days=15)
        super(Issue, self).save(*args, **kwargs)

    def __str__(self):
        return f'Issue {self.sno}: {self.book_id} issued to {self.student_id}'
    
     