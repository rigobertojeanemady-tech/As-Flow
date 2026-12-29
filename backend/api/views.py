from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend

from .models import Todo
from .serializers import TodoSerializer


class TodoViewSet(viewsets.ModelViewSet):
    """
    ViewSet ho an'ny CRUD feno amin'ny Todo.

    Endpoints automatiques (avy amin'ny DefaultRouter):
        GET    /api/todos/           → list
        POST   /api/todos/           → create
        GET    /api/todos/{id}/      → retrieve
        PUT    /api/todos/{id}/      → full update
        PATCH  /api/todos/{id}/      → partial update
        DELETE /api/todos/{id}/      → delete
    """

    queryset = Todo.objects.all()
    serializer_class = TodoSerializer

    filter_backends = [
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter,
    ]
    filterset_fields = ['completed', 'priority']
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'updated_at', 'priority', 'title']
    ordering = ['-created_at']