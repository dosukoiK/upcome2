const baseUnits=[
  {
    "rate": 0.25,
    "damage": 10,
    "range": 158
  },
  {
    "rate": 0.85,
    "damage": 16,
    "range": 175,
    "splash": 65
  },
  {
    "rate": 0.6,
    "damage": 4,
    "range": 124,
    "splash": 100,
    "slow": true
  },
  {
    "rate": 0.65,
    "damage": 34,
    "range": 215
  },
  {
    "rate": 0.53,
    "damage": 11,
    "range": 151,
    "splash": 54,
    "slow": true
  },
  {
    "rate": 0.23,
    "damage": 13,
    "range": 112
  }
];
const awakened=[
  {
    "damage": 42,
    "rate": 0.22,
    "range": 196,
    "splash": 35,
    "awakening": "貫通する矢で小範囲を連射"
  },
  null,
  {
    "damage": 82,
    "rate": 0.5,
    "range": 155,
    "splash": 120,
    "awakening": "広範囲に高ダメージと足止め"
  },
  null,
  null,
  {
    "damage": 50,
    "rate": 0.23,
    "range": 140,
    "splash": 43,
    "awakening": "突きが周囲の敵にも当たる"
  }
];
const waves=[
  {
    "wave": 1,
    "left": 26,
    "right": 0,
    "hp": 19,
    "speed": 78,
    "interval": 0.22,
    "kind": "左から小型の群れ"
  },
  {
    "wave": 2,
    "left": 24,
    "right": 20,
    "hp": 28,
    "speed": 89,
    "interval": 0.16,
    "kind": "左右から速い敵"
  },
  {
    "wave": 3,
    "left": 19,
    "right": 34,
    "hp": 37,
    "speed": 71,
    "interval": 0.15,
    "kind": "右に大群、左に重装兵",
    "heavy": 0
  },
  {
    "wave": 4,
    "left": 58,
    "right": 50,
    "hp": 39,
    "speed": 68,
    "interval": 0.065,
    "kind": "左右から一斉に大群"
  },
  {
    "wave": 5,
    "left": 46,
    "right": 47,
    "hp": 48,
    "speed": 73,
    "interval": 0.086,
    "kind": "右の道にボス出現",
    "boss": 1
  },
  {
    "wave": 6,
    "left": 47,
    "right": 30,
    "hp": 51,
    "speed": 74.37,
    "interval": 0.1144,
    "boss": null,
    "bossName": null,
    "upgradedBoss": false,
    "heavy": 0,
    "shieldCount": 0,
    "shieldHealth": 7.048,
    "kind": "左から重装兵、反対側から小型の群れ"
  },
  {
    "wave": 7,
    "left": 31,
    "right": 48,
    "hp": 56,
    "speed": 74.74,
    "interval": 0.1138,
    "boss": null,
    "bossName": null,
    "upgradedBoss": false,
    "heavy": 1,
    "shieldCount": 0,
    "shieldHealth": 7.056,
    "kind": "右から重装兵、反対側から小型の群れ"
  },
  {
    "wave": 8,
    "left": 48,
    "right": 31,
    "hp": 60,
    "speed": 75.11,
    "interval": 0.11320000000000001,
    "boss": null,
    "bossName": null,
    "upgradedBoss": false,
    "heavy": 0,
    "shieldCount": 0,
    "shieldHealth": 7.064,
    "kind": "左から重装兵、反対側から小型の群れ"
  },
  {
    "wave": 9,
    "left": 32,
    "right": 49,
    "hp": 64,
    "speed": 75.48,
    "interval": 0.1126,
    "boss": null,
    "bossName": null,
    "upgradedBoss": false,
    "heavy": 1,
    "shieldCount": 0,
    "shieldHealth": 7.072,
    "kind": "右から重装兵、反対側から小型の群れ"
  },
  {
    "wave": 10,
    "left": 50,
    "right": 33,
    "hp": 68,
    "speed": 75.85,
    "interval": 0.112,
    "boss": 0,
    "bossName": null,
    "upgradedBoss": false,
    "heavy": 0,
    "shieldCount": 0,
    "shieldHealth": 7.08,
    "kind": "左ルートにボス"
  }
];
