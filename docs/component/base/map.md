# HqMap

地图容器组件，所有其他地图组件都必须放在 HqMap 组件内。

## 基础用法

```vue
<template>
  <hq-map :center="[116.4074, 39.9042]" :zoom="12">
    <hq-map-tile-layer :url-template="urlTemplate" />
  </hq-map>
</template>

<script>
export default {
  data() {
    return {
      urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
    }
  }
}
</script>
```

## Props

| 属性名 | 描述 | 类型 | 默认值 |
|--------|------|------|--------|
| center | 地图中心点 | Array/Object | [0, 0] |
| zoom | 缩放级别 | Number | 0 |
| minZoom | 最小缩放级别 | Number | null |
| maxZoom | 最大缩放级别 | Number | null |
| baseLayer | 基础图层 | Object | null |
| maxExtent | 地图边界 | Object | null |
| draggable | 是否可拖动 | Boolean | true |
| scrollWheelZoom | 是否允许滚轮缩放 | Boolean | true |
| doubleClickZoom | 是否允许双击缩放 | Boolean | true |
| touchZoom | 是否允许触摸缩放 | Boolean | true |

## 事件

| 事件名 | 描述 | 参数 |
|--------|------|------|
| ready | 地图初始化完成 | map 实例 |
| click | 点击地图 | event |
| dblclick | 双击地图 | event |
| movestart | 开始移动 | event |
| moving | 移动中 | event |
| moveend | 移动结束 | event |
| zoomstart | 开始缩放 | event |
| zoomend | 缩放结束 | event |

## 方法

| 方法名 | 描述 | 参数 |
|--------|------|------|
| getMap | 获取地图实例 | - |
| setCenter | 设置中心点 | center, padding |
| setZoom | 设置缩放级别 | zoom, options |
| setView | 设置视图 | view |
| fitExtent | 适应范围 | extent, options |

## 示例

### 同步中心点和缩放级别

```vue
<template>
  <div>
    <div>中心: {{ center }}, 缩放: {{ zoom }}</div>
    <hq-map :center.sync="center" :zoom.sync="zoom">
      <hq-map-tile-layer :url-template="urlTemplate" />
    </hq-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      center: [116.4074, 39.9042],
      zoom: 12,
      urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
    }
  }
}
</script>
```

### 限制地图范围

```vue
<template>
  <hq-map 
    :center="[116.4074, 39.9042]" 
    :zoom="12"
    :max-extent="maxExtent"
    :min-zoom="10"
    :max-zoom="18"
  >
    <hq-map-tile-layer :url-template="urlTemplate" />
  </hq-map>
</template>

<script>
export default {
  data() {
    return {
      urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      maxExtent: {
        xmin: 115.7,
        ymin: 39.4,
        xmax: 117.4,
        ymax: 41.6
      }
    }
  }
}
</script>
```
