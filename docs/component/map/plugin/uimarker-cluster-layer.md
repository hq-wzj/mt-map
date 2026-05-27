---
sidebarDepth: 0
---

# mt-map-ui-marker-cluster-layer

<example file="map/plugin/uimarker-cluster/uimarker-cluster" />

## Props

#### options 支持 mt-map-ui-marker-cluster-layer 除 id 的全部属性

:::warning
属性优先级: defaultProps < options < 实际传入的 props
:::
:::warning
geometries 只响应 immutable 数据
:::
| 属性名 | 描述 | 类型 | 默认值 | 备注 |
| ------------- | ---------------- | --------- | ------- | ----- |
| id | layer id | String \| Number | | required |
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
