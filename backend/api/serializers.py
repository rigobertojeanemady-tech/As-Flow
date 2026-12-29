from rest_framework import serializers
from .models import Todo


class TodoSerializer(serializers.ModelSerializer):
    """
    Serializer ho an'ny CRUD feno amin'ny Todo.
    
    - Read-only: id, created_at, updated_at, finished_at
    - Writable: title, description, completed, priority
    - Validation: title (tsy foana, max 200), description (max 1000)
    """

    priority_display = serializers.CharField(
        source='get_priority_display',
        read_only=True,
    )

    class Meta:
        model = Todo
        fields = [
            'id',
            'title',
            'description',
            'completed',
            'priority',
            'priority_display',
            'created_at',
            'updated_at',
            'finished_at',
        ]
        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
            'finished_at',
            'priority_display',
        ]

    # ─── Validation ────────────────────────────────────────────

    def validate_title(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError(
                "Ny titre tsy azo foana."
            )
        if len(value) > 200:
            raise serializers.ValidationError(
                "Ny titre dia tsy mihoatra ny 200 caractères."
            )
        return value

    def validate_description(self, value):
        if value is None:
            return None
        value = value.strip()
        if len(value) > 1000:
            raise serializers.ValidationError(
                "Ny description dia tsy mihoatra ny 1000 caractères."
            )
        return value or None