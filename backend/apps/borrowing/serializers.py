from rest_framework import serializers
from django.utils import timezone
from .models import BorrowRecord
from apps.books.serializers import BookListSerializer


class BorrowRecordSerializer(serializers.ModelSerializer):
    """Serializer for creating a new borrow record."""

    book_detail = BookListSerializer(source='book', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = BorrowRecord
        fields = [
            'id', 'user', 'username', 'book', 'book_detail',
            'borrowed_at', 'returned_at', 'is_returned',
        ]
        read_only_fields = ['id', 'user', 'borrowed_at', 'returned_at', 'is_returned']

    def validate_book(self, book):
        """Reject borrow if the book has no available copies."""
        if book.available_copies < 1:
            raise serializers.ValidationError(
                f'"{book.title}" has no available copies right now.'
            )
        return book

    def create(self, validated_data):
        """Attach the requesting user automatically."""
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class ReturnSerializer(serializers.Serializer):
    """Minimal serializer for the return action — no extra input needed."""
    pass
