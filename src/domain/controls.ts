import type { Field, Scenario } from '../core/types'

export const controls: Field[] = [
  {
    "key": "angle",
    "label": "目标小夹角",
    "type": "number",
    "unit": "°",
    "min": 0,
    "max": 180,
    "step": 0.1
  },
  {
    "key": "offset",
    "label": "演示钟快慢",
    "type": "number",
    "unit": "分钟",
    "min": -120,
    "max": 120,
    "step": 1
  }
]

export const scenarios: Scenario[] = [
  {
    "name": "直角镜头",
    "description": "两支指针成直角",
    "values": {
      "angle": 90,
      "offset": 0
    }
  },
  {
    "name": "重合镜头",
    "description": "只保留同向重合",
    "values": {
      "angle": 0,
      "offset": 0
    }
  },
  {
    "name": "快钟平角",
    "description": "演示钟调快五分钟拍摄反向共线",
    "values": {
      "angle": 180,
      "offset": 5
    }
  }
]
