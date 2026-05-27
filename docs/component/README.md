# 介绍

HQ Map 是一个基于 Vue 2 和 MapTalks 的地图组件库，提供了丰富的地图组件，帮助你快速构建地图应用。

## 安装

```bash
npm install hq-map
# 或
yarn add hq-map
# 或
pnpm add hq-map
```

## 全局注册

```javascript
import Vue from 'vue'
import HqMap from 'hq-map'

Vue.use(HqMap)
```

## 按需引入

```javascript
import { HqMap, HqMapTileLayer, HqMapMarker } from 'hq-map'

export default {
  components: {
    HqMap,
    HqMapTileLayer,
    HqMapMarker
  }
}
```

## 基础示例

```vue
<template>
  <div class="map-container">
    <hq-map :center="[116.4074, 39.9042]" :zoom="12">
      <hq-map-tile-layer 
        :url-template="urlTemplate" 
        :subdomains="['a', 'b', 'c']"
      />
      <hq-map-marker :coordinate="[116.4074, 39.9042]">
        <hq-map-info-window title="北京">
          中华人民共和国首都
        </hq-map-info-window>
      </hq-map-marker>
    </hq-map>
  </div>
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

<style>
.map-container {
  width: 100%;
  height: 500px;
}
</style>
```

## 组件列表

### 基础
- [HqMap](./base/map.md) - 地图容器

### 图层
- [HqMapTileLayer](./layers/tile-layer.md) - 瓦片图层
- [HqMapVectorLayer](./layers/vector-layer.md) - 矢量图层

### 几何图形
- [HqMapMarker](./geometries/marker.md) - 标记点
- [HqMapLineString](./geometries/line-string.md) - 线
- [HqMapPolygon](./geometries/polygon.md) - 多边形

### 控件
- [HqMapZoom](./controls/zoom.md) - 缩放控件
- [HqMapScale](./controls/scale.md) - 比例尺
