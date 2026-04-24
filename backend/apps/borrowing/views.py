from django.utils import timezone
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import BorrowRecord
from .serializers import BorrowRecordSerializer


class BorrowViewSet(viewsets.ModelViewSet):
    """
    Handles borrowing and returning of books.
    Users can only see their own borrow records.
    """

    serializer_class = BorrowRecordSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'post', 'head', 'options']

    def get_queryset(self):
        """Filter records to the currently authenticated user only."""
        return BorrowRecord.objects.filter(user=self.request.user).select_related('book')

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return Response({'success': True, 'data': serializer.data})

    def create(self, request, *args, **kwargs):
        """Borrow a book — creates a BorrowRecord and decrements available_copies."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {'success': True, 'data': serializer.data, 'message': 'Book borrowed successfully.'},
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=['post'], url_path='return')
    def return_book(self, request, pk=None):
        """
        POST /api/borrows/{id}/return/
        Marks the borrow record as returned and restores the book's available copy.
        """
        record = self.get_object()

        if record.is_returned:
            return Response(
                {'success': False, 'message': 'This book has already been returned.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Mark returned and restore copy count
        record.is_returned = True
        record.returned_at = timezone.now()
        record.save(update_fields=['is_returned', 'returned_at'])

        record.book.available_copies += 1
        record.book.save(update_fields=['available_copies'])

        serializer = self.get_serializer(record)
        return Response(
            {'success': True, 'data': serializer.data, 'message': 'Book returned successfully.'}
        )
