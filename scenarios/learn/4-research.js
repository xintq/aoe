// Learn to Play lesson (js/scenario-ui.js loads it on demand; vocabulary: docs/scenarios.md)
SCENARIOS["learn-4"] =
{
  "map": "small",
  "seed": 21,
  "numTeams": 2,
  "fog": true,
  "controllers": ["human", "human"],
  "names": ["苏格兰人", "英格兰人"],
  "victory": "custom",
  "camera": {"x": 30, "y": 31},
  "title": "研究科技",
  "resources": [
    {"food": 800, "wood": 200, "gold": 100, "stone": 0},
    {"food": 0, "wood": 0, "gold": 0, "stone": 0}
  ],
  "terrain": [
    {"t": "FOREST", "x": 13, "y": 13, "w": 9, "h": 10},
    {"t": "FOREST", "x": 0, "y": 0, "w": 60, "h": 3},
    {"t": "FOREST", "x": 0, "y": 3, "w": 3, "h": 57},
    {"t": "FOREST", "x": 44, "y": 12, "w": 6, "h": 8},
    {"t": "FOREST", "x": 40, "y": 46, "w": 10, "h": 6},
    {"t": "BERRIES", "x": 35, "y": 24, "w": 3, "h": 1},
    {"t": "GOLD", "x": 38, "y": 37, "w": 2, "h": 2},
    {"t": "STONE", "x": 19, "y": 38, "w": 2, "h": 2}
  ],
  "entities": [
    {"b": "TC", "x": 28, "y": 28, "team": 0, "tag": "tc"},
    {"b": "HOUSE", "x": 26, "y": 24, "team": 0},
    {"b": "HOUSE", "x": 33, "y": 26, "team": 0},
    {"b": "LCAMP", "x": 22, "y": 22, "team": 0},
    {"b": "MILL", "x": 35, "y": 21, "team": 0},
    {"b": "BARRACKS", "x": 31, "y": 35, "team": 0},
    {"u": "villager", "x": 27, "y": 33, "team": 0},
    {"u": "villager", "x": 29, "y": 33, "team": 0},
    {"u": "villager", "x": 31, "y": 33, "team": 0},
    {"u": "villager", "x": 33, "y": 30, "team": 0},
    {"u": "villager", "x": 33, "y": 32, "team": 0},
    {"u": "villager", "x": 26, "y": 33, "team": 0},
    {"u": "villager", "x": 33, "y": 28, "team": 0},
    {"u": "villager", "x": 25, "y": 32, "team": 0},
    {"u": "militia", "x": 36, "y": 33, "team": 0},
    {"u": "militia", "x": 37, "y": 34, "team": 0}
  ],
  "areas": {},
  "objectives": [
    {"id": "feudal", "text": "升级到封建时代。"},
    {"id": "axe", "text": "在伐木场研究双刃斧。"},
    {"id": "forging", "text": "在兵营研究锻造。"},
    {"id": "archers", "text": "训练 2 名弓箭手。"}
  ],
  "triggers": [],
  "steps": [
    {"do": [{"goal": "feudal"}, {"say": "升级时代可以解锁新的建筑、单位和科技。{Click}城镇中心，花 500 食物升级到封建时代。升级需要时间，其间可以让村民继续工作。", "task": "在城镇中心升级到封建时代。"}]},
    {"hint": {"research": "age"}, "when": [{"age": 1}], "do": [{"done": "feudal"}, {"goal": "axe"}, {"say": "欢迎来到封建时代！不同的科技需要在相应的建筑中研究。{Click}伐木场，研究双刃斧，提高村民的伐木速度。", "task": "在伐木场研究双刃斧。"}]},
    {"hint": {"research": "double_bit_axe"}, "when": [{"tech": "double_bit_axe"}], "do": [{"done": "axe"}, {"goal": "forging"}, {"say": "你可以在兵营改良武器和护甲。在那里研究锻造，让步兵和骑兵的攻击力提高 1 点。", "task": "在兵营研究锻造。"}]},
    {"hint": {"research": "forging"}, "when": [{"tech": "forging"}], "do": [{"done": "forging"}, {"goal": "archers"}, {"say": "封建时代还解锁了弓箭手、长矛兵和侦察骑兵。在兵营训练两名弓箭手。弓箭手能从远处攻击，擅长对付长矛兵，但要小心敌方的侦察骑兵。", "task": "在兵营训练 2 名弓箭手。"}]},
    {"hint": {"train": "archer"}, "when": [{"own": "archer", "n": 2}], "do": [{"done": "archers"}, {"say": "你已经掌握了基础操作。现在回到主菜单，开始一局游戏，与对手一较高下吧！"}]},
    {"when": [{"after": 4}], "do": [{"win": true}]}
  ]
};
