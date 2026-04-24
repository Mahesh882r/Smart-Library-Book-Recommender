from django.contrib import admin
from .models import BorrowRecord


@admin.register(BorrowRecord)
class BorrowRecordAdmin(admin.ModelAdmin):
    list_display = ['user', 'book', 'borrowed_at', 'returned_at', 'is_returned']
    list_filter = ['is_returned']
    search_fields = ['user__username', 'book__title']
    ordering = ['-borrowed_at']
