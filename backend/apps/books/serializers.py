from rest_framework import serializers
from .models import Book


class BookListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for list views — omits description."""

    is_available = serializers.ReadOnlyField()

    class Meta:
        model = Book
        fields = ['id', 'title', 'author', 'genre', 'isbn', 'available_copies', 'is_available']


class BookSerializer(serializers.ModelSerializer):
    """Full serializer including description for detail / create / update views."""

    is_available = serializers.ReadOnlyField()

    class Meta:
        model = Book
        fields = [
            'id', 'title', 'author', 'genre', 'isbn',
            'description', 'available_copies', 'is_available',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_isbn(self, value: str) -> str:
        """Ensure ISBN contains only digits and is 10 or 13 characters."""
        clean = value.replace('-', '').replace(' ', '')
        if not clean.isdigit() or len(clean) not in (10, 13):
            raise serializers.ValidationError('ISBN must be 10 or 13 digits.')
        return clean
