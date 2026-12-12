import type { Field, Item } from '../core/types'

export const fields: Field[] = [
  {
    "key": "hour",
    "label": "开拍小时",
    "type": "number",
    "unit": "时",
    "min": 0,
    "max": 23,
    "step": 1
  },
  {
    "key": "minute",
    "label": "开拍分钟",
    "type": "number",
    "unit": "分",
    "min": 0,
    "max": 59,
    "step": 1
  },
  {
    "key": "span",
    "label": "时窗长度",
    "type": "number",
    "unit": "分钟",
    "min": 1,
    "max": 1440,
    "step": 1
  }
]

export const seedRecords: Item[] = [
  {
    "id": "201-1",
    "name": "晨课",
    "group": "教室甲",
    "note": "先校正演示钟",
    "values": {
      "hour": 9,
      "minute": 0,
      "span": 90
    }
  },
  {
    "id": "201-2",
    "name": "午场",
    "group": "教室乙",
    "note": "顶视机位",
    "values": {
      "hour": 11,
      "minute": 45,
      "span": 60
    }
  },
  {
    "id": "201-3",
    "name": "补录",
    "group": "教室乙",
    "note": "接续午场",
    "values": {
      "hour": 12,
      "minute": 45,
      "span": 30
    }
  },
  {
    "id": "201-4",
    "name": "开放课",
    "group": "报告厅",
    "note": "加拍同角异向",
    "values": {
      "hour": 14,
      "minute": 20,
      "span": 120
    }
  },
  {
    "id": "201-5",
    "name": "夕场",
    "group": "教室甲",
    "note": "短场试拍",
    "values": {
      "hour": 17,
      "minute": 50,
      "span": 20
    }
  },
  {
    "id": "201-6",
    "name": "夜场",
    "group": "报告厅",
    "note": "保留跨日镜头",
    "values": {
      "hour": 23,
      "minute": 35,
      "span": 65
    }
  }
]
