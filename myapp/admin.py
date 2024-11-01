from django.contrib import admin
from django.utils.html import format_html
from .models import UserProfile, OTP, Book, Issue

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('get_highlighted_name',  'student_id', 'email')  # Keep the original order
    search_fields = ('name', 'email', 'student_id')
    list_filter = ('gender', 'department')

    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.order_by('id')  # Order by id

    def get_serial_number(self, obj):
        return UserProfile.objects.filter(id__lte=obj.id).count()

    def get_highlighted_name(self, obj):
        # Create a link for the name to highlight it
        return format_html('<strong>{}</strong>', obj.name)  # Highlight the name

    get_highlighted_name.short_description = 'Name'

    get_serial_number.short_description = 'S.No'

@admin.register(OTP)
class OTPAdmin(admin.ModelAdmin):
    list_display = ('user', 'otp', 'is_verified', 'created_at')
    search_fields = ('user__email', 'otp')
    list_filter = ('is_verified',)

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ('get_highlighted_book_name',   'author', 'book_id', 'count', 'department')  # Keep the original order
    search_fields = ('book_name', 'author', 'book_id')  
    list_filter = ['department']

    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.order_by('sno')  # Order by sno

    def get_serial_number(self, obj):
        return Book.objects.filter(sno__lte=obj.sno).count()

    def get_highlighted_book_name(self, obj):
        # Create a link for the book name to highlight it
        return format_html('<strong>{}</strong>', obj.book_name)  # Highlight the book name

    get_highlighted_book_name.short_description = 'Book Name'

    get_serial_number.short_description = 'S.No'

@admin.register(Issue)
class IssueAdmin(admin.ModelAdmin):
    list_display = ('student_id', 'book_id', 'issued_date', 'return_date', 'department', 'status')  # Keep the original order
    search_fields = ('book__book_name', 'student_id__username', 'department')  
    list_filter = ['status', 'department', 'issued_date']

    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.order_by('sno')  # Order by sno

    def get_serial_number(self, obj):
        return Issue.objects.filter(sno__lte=obj.sno).count()

    get_serial_number.short_description = 'S.No'
