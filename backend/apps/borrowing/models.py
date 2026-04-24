from django.db import models
from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from apps.books.models import Book

User = get_user_model()


class BorrowRecord(models.Model):
    """
    Tracks every borrowing transaction between a user and a book.
    Automatically adjusts available_copies on borrow and return.
    """

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='borrow_records')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='borrow_records')
    borrowed_at = models.DateTimeField(auto_now_add=True)
    returned_at = models.DateTimeField(null=True, blank=True)
    is_returned = models.BooleanField(default=False)

    class Meta:
        ordering = ['-borrowed_at']
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['book']),
            models.Index(fields=['is_returned']),
        ]

    def __str__(self) -> str:
        status = 'Returned' if self.is_returned else 'Active'
        return f"{self.user.username} → {self.book.title} [{status}]"

    def clean(self):
        """Prevent borrowing if no copies are available."""
        if not self.pk and self.book.available_copies < 1:
            raise ValidationError(f'No copies of "{self.book.title}" are currently available.')

    def save(self, *args, **kwargs):
        """Decrement available_copies when a new record is created (borrow)."""
        if not self.pk:
            self.full_clean()
            self.book.available_copies -= 1
            self.book.save(update_fields=['available_copies'])
        super().save(*args, **kwargs)
