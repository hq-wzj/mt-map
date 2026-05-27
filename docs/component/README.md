# 介绍

MT Map 是一个基于 Vue 2 和 MapTalks 的地图组件库，提供了丰富的地图组件，帮助你快速构建地图应用。

## 安装

```bash
npm install mt-map
# 或
yarn add mt-map
# 或
pnpm add mt-map
```

## 全局注册

```javascript
import Vue from 'vue'
import MtMap from 'mt-map'

Vue.use(MtMap)
```

## 按需引入

```javascript
import { MtMap, MtMapTileLayer, MtMapMarker } from 'mt-map'

export default {
  components: {
    MtMap,
    MtMapTileLayer,
    MtMapMarker
  }
}
```

## 基础示例

```vue
<template>
  <div class="map-container">
    <mt-map :center="[116.4074, 39.9042]" :zoom="12">
      <mt-map-tile-layer 
        :url-template="urlTemplate" 
        :subdomains="['a', 'b', 'c']"
      />
      <mt-map-marker :coordinate="[116.4074, 39.9042]">
        <mt-map-info-window title="北京">
          中华人民共和国首都
        </mt-map-info-window>
      </mt-map-marker>
    </mt-map>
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
- [MtMap](./base/map.md) - 地图容器

### 图层
- [MtMapTileLayer](./layers/tile-layer.md) - 瓦片图层
- [MtMapVectorLayer](./layers/vector-layer.md) - 矢量图层

### 几何图形
- [MtMapMarker](./geometries/marker.md) - 标记点
- [MtMapLineString](./geometries/line-string.md) - 线
- [MtMapPolygon](./geometries/polygon.md) - 多边形

### 控件
- [MtMapZoom](./controls/zoom.md) - 缩放控件
- [MtMapScale](./controls/scale.md) - 比例尺
