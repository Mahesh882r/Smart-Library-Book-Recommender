from collections import Counter
from typing import List
from django.db.models import QuerySet


def get_recommendations(user_id: int, top_n: int = 5) -> QuerySet:
    """
    Frequency-based book recommendation engine.

    Algorithm:
    1. Collect all genres from the user's borrow history.
    2. Count how many times each genre has been borrowed (frequency).
    3. Sort genres by frequency (descending).
    4. Return books in those genres that the user has NOT already borrowed,
       ordered by genre frequency rank.

    Args:
        user_id: Primary key of the User to generate recommendations for.
        top_n:   Maximum number of books to return.

    Returns:
        QuerySet of Book objects ordered by recommendation relevance.
    """
    # Import here to avoid circular imports at module load time
    from apps.borrowing.models import BorrowRecord
    from apps.books.models import Book

    # Step 1 — get all books the user has borrowed (any time, including returned)
    user_records = BorrowRecord.objects.filter(user_id=user_id).select_related('book')
    borrowed_book_ids = [r.book_id for r in user_records]

    if not borrowed_book_ids:
        # Cold-start fallback: return the most recently added books
        return Book.objects.filter(available_copies__gt=0).order_by('-created_at')[:top_n]

    # Step 2 — count genre frequency from borrow history
    genre_counts: Counter = Counter(r.book.genre for r in user_records)

    # Step 3 — build ordered genre list (most borrowed first)
    ranked_genres: List[str] = [genre for genre, _ in genre_counts.most_common()]

    # Step 4 — fetch books not yet borrowed, filtered by the top genres
    candidates = (
        Book.objects
        .filter(genre__in=ranked_genres, available_copies__gt=0)
        .exclude(id__in=borrowed_book_ids)
    )

    # Step 5 — sort in Python so we respect the ranked_genres order
    genre_rank = {genre: idx for idx, genre in enumerate(ranked_genres)}
    sorted_candidates = sorted(candidates, key=lambda b: genre_rank.get(b.genre, 999))

    return sorted_candidates[:top_n]
