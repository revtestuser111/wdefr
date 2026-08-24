from django.db import models

class GameState(models.Model):
    player_name = models.CharField(max_length=32, default='Ashen Wanderer')
    level = models.PositiveIntegerField(default=1)
    xp = models.PositiveIntegerField(default=0)
    health = models.IntegerField(default=100)
    max_health = models.IntegerField(default=100)
    gold = models.PositiveIntegerField(default=24)
    floor = models.PositiveIntegerField(default=1)
    x = models.PositiveIntegerField(default=1)
    y = models.PositiveIntegerField(default=1)
    rooms = models.JSONField(default=list)
    inventory = models.JSONField(default=list)
    equipment = models.JSONField(default=dict)
    quests = models.JSONField(default=list)
    stats = models.JSONField(default=dict)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.player_name} — floor {self.floor}'
