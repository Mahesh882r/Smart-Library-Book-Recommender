from django.contrib import admin
from .models import Book


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'genre', 'isbn', 'available_copies', 'created_at']
    list_filter = ['genre']
    search_fields = ['title', 'author', 'isbn']
    ordering = ['title']
