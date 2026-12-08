// Learn to Play lesson (js/scenario-ui.js loads it on demand; vocabulary: docs/scenarios.md)
SCENARIOS["learn-2"] =
{
  "map": "small",
  "seed": 21,
  "numTeams": 2,
  "fog": true,
  "controllers": ["human", "human"],
  "names": ["苏格兰人", "英格兰人"],
  "victory": "custom",
  "camera": {"x": 30, "y": 31},
  "title": "军队的补给",
  "resources": [
    {"food": 0, "wood": 125, "gold": 0, "stone": 0},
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
    {"u": "villager", "x": 27, "y": 33, "team": 0},
    {"u": "villager", "x": 29, "y": 33, "team": 0},
    {"u": "villager", "x": 31, "y": 33, "team": 0},
    {"u": "villager", "x": 33, "y": 30, "team": 0},
    {"u": "sheep", "x": 24, "y": 25, "team": 0},
    {"u": "sheep", "x": 23, "y": 27, "team": 0},
    {"u": "sheep", "x": 25, "y": 24, "team": 0},
    {"u": "sheep", "x": 22, "y": 26, "team": 0}
  ],
  "areas": {
    "sheep": {"x": 21, "y": 23, "w": 6, "h": 6},
    "forest": {"x": 19, "y": 19, "w": 4, "h": 5},
    "gold": {"x": 37, "y": 36, "w": 4, "h": 4},
    "berries": {"x": 34, "y": 23, "w": 5, "h": 3}
  },
  "objectives": [
    {"id": "food", "text": "从绵羊身上收集 100 食物。"},
    {"id": "vils", "text": "在城镇中心再训练 2 名村民。"},
    {"id": "house", "text": "建造一座住房。"},
    {"id": "wood", "text": "在森林旁建造伐木场，采集 100 木材。"},
    {"id": "gold", "text": "在金矿旁建造采矿场，采集 50 黄金。"},
    {"id": "mill", "text": "在浆果丛旁建造磨坊。"}
  ],
  "triggers": [],
  "steps": [
    {"do": [{"say": "一支军队既要有粮食，也少不了木材和黄金。采集资源、建造建筑都要靠村民。{Click}一名村民。", "task": "{Click}一名村民。"}]},
    {"hint": {"select": "villager"}, "when": [{"ui": "select", "what": "villager"}], "do": [{"goal": "food"}, {"marker": "sheep"}, {"say": "绵羊能提供食物。选中村民后{order}一只绵羊，村民就会宰羊取肉，把肉送回城镇中心。{box}，选中所有村民，再派他们去处理绵羊。", "task": "派村民去收集羊肉。"}]},
    {"hint": {"with": "villager", "on": "sheep"}, "when": [{"res": {"food": 100}}], "do": [{"unmark": "sheep"}, {"done": "food"}, {"goal": "vils"}, {"say": "有了食物就能训练更多村民。{Click}城镇中心，再{click}村民按钮。每名村民消耗 50 食物，先训练两名。", "task": "在城镇中心训练 2 名村民。"}]},
    {"hint": {"train": "villager"}, "when": [{"own": "villager", "n": 6}], "do": [{"done": "vils"}, {"goal": "house"}, {"say": "城镇中心可容纳 10 人，每座住房能让人口上限增加 5。选中一名村民，打开经济建筑菜单，选择住房，再{order}空地确定位置。", "task": "建造一座住房。"}]},
    {"hint": {"build": "HOUSE"}, "when": [{"own": "HOUSE"}], "do": [{"done": "house"}, {"goal": "wood"}, {"marker": "forest"}, {"say": "树木可以提供木材。村民会把木材送到最近的收集点，所以最好把伐木场建在森林边上。选中村民，再{order}树木让他们开始伐木。", "task": "在森林旁建造伐木场，然后开始伐木。"}]},
    {"hint": [{"build": "LCAMP"}, {"with": "villager"}], "when": [{"own": "LCAMP"}, {"res": {"wood": 100}}], "do": [{"unmark": "forest"}, {"done": "wood"}, {"goal": "gold"}, {"marker": "gold"}, {"say": "训练士兵和升级时代都需要黄金。在东南方的金矿旁建造采矿场，派一两名村民去采金。", "task": "在金矿旁建造采矿场，然后开始采金。"}]},
    {"hint": [{"build": "MCAMP"}, {"with": "villager"}], "when": [{"own": "MCAMP"}, {"res": {"gold": 50}}], "do": [{"unmark": "gold"}, {"done": "gold"}, {"goal": "mill"}, {"marker": "berries"}, {"say": "羊肉很快就会吃完。村民也能采集浆果，把它们送到磨坊。在浆果丛旁花 100 木材建造一座磨坊。稍后还能在磨坊旁开垦农田，持续获取食物。", "task": "在浆果丛旁建造磨坊。"}]},
    {"hint": {"build": "MILL"}, "when": [{"own": "MILL"}], "do": [{"unmark": "berries"}, {"done": "mill"}, {"say": "村庄已经有了稳定的粮食供应，你的军队不用再挨饿了！"}]},
    {"when": [{"after": 4}], "do": [{"win": true}]}
  ]
};
