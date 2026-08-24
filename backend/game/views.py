import random
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import GameState
from .serializers import GameStateSerializer

ITEMS = {
    'ember_blade': {'id': 'ember_blade', 'name': 'Ember Blade', 'type': 'weapon', 'rarity': 'Rare', 'power': 18, 'icon': '⚔'},
    'moon_potion': {'id': 'moon_potion', 'name': 'Moon Potion', 'type': 'consumable', 'rarity': 'Common', 'power': 30, 'icon': '✦'},
    'iron_ward': {'id': 'iron_ward', 'name': 'Iron Ward', 'type': 'armor', 'rarity': 'Uncommon', 'power': 8, 'icon': '◈'},
}
ENEMIES = {'shade': ('Gloom Shade', 36, 9, '☠'), 'fang': ('Cave Fang', 52, 12, '♞'), 'warden': ('Crypt Warden', 110, 18, '♜')}

def generate_rooms(floor):
    random.seed(f'crypt-{floor}')
    rooms = []
    for y in range(5):
        for x in range(7):
            roll = random.random()
            kind = 'empty' if roll < .48 else ('loot' if roll < .65 else ('enemy' if roll < .86 else 'elite'))
            if x == 1 and y == 1: kind = 'start'
            if x == 6 and y == 4: kind = 'boss'
            rooms.append({'x': x, 'y': y, 'kind': kind, 'cleared': kind in ('start', 'empty'), 'enemy': None if kind not in ('enemy', 'elite', 'boss') else enemy_for(kind, floor)})
    return rooms

def enemy_for(kind, floor):
    key = 'warden' if kind == 'boss' else ('fang' if kind == 'elite' else 'shade')
    name, hp, attack, icon = ENEMIES[key]
    return {'type': key, 'name': name, 'hp': hp + floor * 6, 'maxHp': hp + floor * 6, 'attack': attack + floor, 'icon': icon}

def fresh_state():
    return GameState.objects.create(rooms=generate_rooms(1), inventory=[ITEMS['moon_potion']], equipment={'weapon': ITEMS['ember_blade'], 'armor': None}, quests=[{'id': 'first-blood', 'title': 'First Blood', 'detail': 'Defeat 3 enemies', 'progress': 0, 'goal': 3, 'done': False}], stats={'enemies_defeated': 0, 'rooms_cleared': 1, 'damage_dealt': 0, 'deaths': 0})

def get_state():
    state = GameState.objects.order_by('-updated_at').first()
    return state or fresh_state()

def save(state):
    state.save(update_fields=['level','xp','health','max_health','gold','floor','x','y','rooms','inventory','equipment','quests','stats','updated_at'])

@api_view(['GET'])
def game_state(request):
    return Response(GameStateSerializer(get_state()).data)

@api_view(['POST'])
def move(request):
    state = get_state(); direction = request.data.get('direction')
    delta = {'up': (0, -1), 'down': (0, 1), 'left': (-1, 0), 'right': (1, 0)}.get(direction)
    if not delta: return Response({'detail': 'Invalid direction'}, status=status.HTTP_400_BAD_REQUEST)
    nx, ny = state.x + delta[0], state.y + delta[1]
    if not (0 <= nx < 7 and 0 <= ny < 5): return Response(GameStateSerializer(state).data)
    state.x, state.y = nx, ny
    room = next(r for r in state.rooms if r['x'] == nx and r['y'] == ny)
    if room['kind'] == 'loot' and not room['cleared']:
        room['cleared'] = True; state.inventory.append(random.choice(list(ITEMS.values()))); state.gold += 12; state.stats['rooms_cleared'] += 1
    save(state); return Response(GameStateSerializer(state).data)

@api_view(['POST'])
def combat(request):
    state = get_state(); room = next(r for r in state.rooms if r['x'] == state.x and r['y'] == state.y); enemy = room.get('enemy')
    if room['kind'] not in ('enemy','elite','boss') or room['cleared'] or not enemy: return Response(GameStateSerializer(state).data)
    weapon = state.equipment.get('weapon') or {}; damage = 10 + weapon.get('power', 0) + state.level * 2; enemy['hp'] -= damage; state.stats['damage_dealt'] += damage
    if enemy['hp'] <= 0:
        room['cleared'] = True; state.xp += 45 if enemy['type'] == 'warden' else 20; state.gold += 35 if enemy['type'] == 'warden' else 8; state.stats['enemies_defeated'] += 1
        for quest in state.quests:
            if quest['id'] == 'first-blood': quest['progress'] = min(quest['goal'], quest['progress'] + 1); quest['done'] = quest['progress'] >= quest['goal']
        if enemy['type'] != 'warden' and random.random() > .35: state.inventory.append(ITEMS['moon_potion'])
        if state.xp >= state.level * 100: state.level += 1; state.max_health += 18; state.health = state.max_health
    else: state.health -= enemy['attack']
    if state.health <= 0:
        state.health = state.max_health; state.floor = 1; state.x, state.y = 1, 1; state.rooms = generate_rooms(1); state.stats['deaths'] += 1
    save(state); return Response(GameStateSerializer(state).data)

@api_view(['POST'])
def restart(request):
    GameState.objects.all().delete(); return Response(GameStateSerializer(fresh_state()).data)

@api_view(['GET'])
def leaderboard(request):
    states = GameState.objects.order_by('-floor', '-level', '-xp')[:10]
    return Response([{'rank': i + 1, 'name': s.player_name, 'floor': s.floor, 'level': s.level, 'xp': s.xp} for i, s in enumerate(states)])
