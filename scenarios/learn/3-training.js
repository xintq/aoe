// Learn to Play lesson (js/scenario-ui.js loads it on demand; vocabulary: docs/scenarios.md)
SCENARIOS["learn-3"] =
{
  "map": "small",
  "seed": 21,
  "numTeams": 2,
  "fog": true,
  "controllers": ["human", "human"],
  "names": ["苏格兰人", "英格兰人"],
  "victory": "custom",
  "camera": {"x": 30, "y": 31},
  "title": "训练部队",
  "resources": [
    {"food": 300, "wood": 200, "gold": 100, "stone": 0},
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
    {"u": "villager", "x": 27, "y": 33, "team": 0},
    {"u": "villager", "x": 29, "y": 33, "team": 0},
    {"u": "villager", "x": 31, "y": 33, "team": 0},
    {"u": "villager", "x": 33, "y": 30, "team": 0},
    {"u": "villager", "x": 33, "y": 32, "team": 0},
    {"u": "villager", "x": 26, "y": 33, "team": 0},
    {"u": "villager", "x": 33, "y": 28, "team": 0},
    {"u": "villager", "x": 25, "y": 32, "team": 0},
    {"u": "sheep", "x": 24, "y": 25, "team": 0},
    {"u": "sheep", "x": 23, "y": 27, "team": 0},
    {"u": "sheep", "x": 25, "y": 24, "team": 0},
    {"u": "sheep", "x": 22, "y": 26, "team": 0}
  ],
  "areas": {"raid": {"x": 52, "y": 26, "w": 3, "h": 2}, "field": {"x": 34, "y": 32, "w": 4, "h": 4}},
  "objectives": [
    {"id": "barracks", "text": "建造一座兵营。"},
    {"id": "army", "text": "训练 4 名民兵。"},
    {"id": "defend", "text": "击败英军袭击者。"}
  ],
  "triggers": [
    {"id": "lost", "when": [{"atMost": "TC", "team": 0, "n": 0}], "do": [{"lose": true}]}
  ],
  "steps": [
    {"do": [{"goal": "barracks"}, {"say": "探子来报，英军正在袭击附近的村庄。你需要一支军队。选中一名村民，打开军事建筑菜单，花 175 木材建造兵营，就能在里面训练士兵。", "task": "建造一座兵营。"}]},
    {"hint": {"build": "BARRACKS"}, "when": [{"own": "BARRACKS"}], "do": [{"done": "barracks"}, {"goal": "army"}, {"say": "{Click}兵营训练民兵。每名民兵消耗 60 食物和 20 黄金。你可以连续下达训练指令，让 4 名民兵依次出营。", "task": "在兵营训练 4 名民兵。"}]},
    {"hint": {"train": "militia"}, "when": [{"own": "militia", "n": 4}], "do": [{"done": "army"}, {"goal": "defend"}, {"spawn": "militia", "team": 1, "at": "raid", "n": 4, "tag": "raiders"}, {"attack": "#raiders", "team": 1, "target": "#tc"}, {"say": "英军袭击者从东面来了！选中民兵，再{order}敌人发动攻击。村民遇险时，敲响城镇警钟，他们就会跑进城镇中心避难。驻有村民的城镇中心会向敌人射箭。", "task": "攻击英军袭击者。"}]},
    {"hint": {"with": "military", "on": "#raiders"}, "when": [{"destroyed": "raiders"}], "do": [{"done": "defend"}, {"say": "来犯的敌军已被击溃。你的部队已经能够保卫村庄！"}]},
    {"when": [{"after": 4}], "do": [{"win": true}]}
  ]
};
