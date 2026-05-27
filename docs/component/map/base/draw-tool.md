---
sidebarDepth: 0
---

# mt-map-draw-tool

## Demo

<example file="map/base/maptool/draw-tool" />

## Props

#### options 支持 mt-map-draw-tool 全部属性

:::warning
属性优先级: defaultProps < options < 实际传入的 props
:::
| 属性名 | 描述 | 类型 | 默认值 | 备注 |
| ------------- | ---------------- | --------- | ------- | ----- |
| enable | 是否激活绘制工具 | Boolean | false | |
| once | 绘制结束后立即禁用 | Boolean | true | |
| mode | geometry 类型 | String | Point | Point | LineString | Polygon | Circle | Ellipse | Rectangle | FreeHandLineString | FreeHandPolygon |
| symbol | geometry 的 symbol | Object | null | |
| autoPanAtEdge | 是否自动判断边缘| Boolean | false | |

## Events

| 事件名 | 参数 | 说明 |
| ------ | ---- | ---- |

## Methods

| 方法名 | 参数 | 返回值 | 说明 |
| ------ | ---- | ------ | ---- |

## slots

| slot 名字 | 说明 |
| --------- | ---- |
