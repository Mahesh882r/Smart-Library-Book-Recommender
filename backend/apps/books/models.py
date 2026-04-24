import uuid
from django.db import models


class Book(models.Model):
    """Represents a book available in the library."""

    class Genre(models.TextChoices):
        FICTION = 'Fiction', 'Fiction'
        NON_FICTION = 'Non-Fiction', 'Non-Fiction'
        SCIENCE = 'Science', 'Science'
        HISTORY = 'History', 'History'
        TECHNOLOGY = 'Technology', 'Technology'
        OTHER = 'Other', 'Other'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    author = models.CharField(max_length=255)
    genre = models.CharField(max_length=20, choices=Genre.choices, default=Genre.OTHER)
    isbn = models.CharField(max_length=13, unique=True)
    description = models.TextField(blank=True)
    available_copies = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['title']
        indexes = [
            models.Index(fields=['genre']),
            models.Index(fields=['author']),
        ]

    def __str__(self) -> str:
        return f"{self.title} by {self.author}"

    @property
    def is_available(self) -> bool:
        """Returns True if at least one copy is available for borrowing."""
        return self.available_copies > 0
