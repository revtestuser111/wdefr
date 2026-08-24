from django.urls import path
from .views import game_state, leaderboard, move, combat, restart

urlpatterns = [
    path('game/', game_state),
    path('game/move/', move),
    path('game/combat/', combat),
    path('game/restart/', restart),
    path('leaderboard/', leaderboard),
]
