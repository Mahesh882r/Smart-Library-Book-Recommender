from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .engine import get_recommendations
from apps.books.serializers import BookListSerializer


class RecommendationView(APIView):
    """
    GET /api/recommendations/
    Returns a personalized list of book recommendations for the authenticated user
    based on their borrowing frequency history.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        top_n = int(request.query_params.get('limit', 5))
        books = get_recommendations(user_id=request.user.id, top_n=top_n)
        serializer = BookListSerializer(books, many=True)
        return Response({
            'success': True,
            'data': serializer.data,
            'message': f'Top {len(serializer.data)} recommendations generated.',
        })
