---
sidebarDepth: 0
---

# mt-map-image-layer

<example file="map/base/layer/image" />

## Props

#### options 支持 mt-map-image-layer 除 id, images 的全部属性

:::warning
属性优先级: defaultProps < options < 实际传入的 props
:::
| 属性名 | 描述 | 类型 | 默认值 | 备注 |
| ------------- | ---------------- | --------- | ------- | ----- |
| id | layer id | String \| Number | | required |
| images | 图片 | Array | null | |
| crossOrigin | - | String | null | |
| renderer | 渲染引擎 | String | gl | canvas 不支持倾斜 |
| options | layer 属性 | Object | {} | 除 ID 之外的 layer options |

## Events

| 事件名 | 参数               | 说明                          |
| ------ | ------------------ | ----------------------------- |
| ready  | layer, mapInstance | 图层已准备好,可以获取图层实例 |

## Methods

| 方法名   | 参数 | 返回值 | 说明         |
| -------- | ---- | ------ | ------------ |
| getLayer | -    | layer  | 获取图层实例 |
| getMap   | -    | map    | 获取地图实例 |

## slots

| slot 名字 | 说明 |
| --------- | ---- |
