from rest_framework import serializers
from .models import GameState

class GameStateSerializer(serializers.ModelSerializer):
    class Meta:
        model = GameState
        fields = '__all__'
        read_only_fields = ['id', 'updated_at']
