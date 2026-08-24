from rest_framework.test import APITestCase
from .models import GameState

class GameApiTests(APITestCase):
    def test_game_bootstraps_and_restarts(self):
        response = self.client.get('/api/game/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['floor'], 1)
        response = self.client.post('/api/game/restart/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(GameState.objects.count(), 1)

    def test_invalid_movement_is_rejected(self):
        response = self.client.post('/api/game/move/', {'direction': 'teleport'}, format='json')
        self.assertEqual(response.status_code, 400)
