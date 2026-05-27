# HQ Map

基于 Vue 2 和 MapTalks 的地图组件库

## 特性

- 🗺️ 基于 MapTalks 的高性能地图引擎
- 🧩 丰富的 Vue 组件，包括地图、图层、几何图形、控件等
- 📦 开箱即用，支持按需加载
- 📝 完整的文档和示例

## 安装

```bash
npm install hq-map
# 或
yarn add hq-map
# 或
pnpm add hq-map
```

## 快速开始

```vue
<template>
  <hq-map :center="[116.4074, 39.9042]" :zoom="12">
    <hq-map-tile-layer :url-template="urlTemplate" />
    <hq-map-marker :coordinate="[116.4074, 39.9042]" />
  </hq-map>
</template>

<script>
import { HqMap, HqMapTileLayer, HqMapMarker } from 'hq-map'

export default {
  components: {
    HqMap,
    HqMapTileLayer,
    HqMapMarker
  },
  data() {
    return {
      urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
    }
  }
}
</script>
```

## 组件列表

### 基础组件
- `HqMap` - 地图容器

### 图层组件
- `HqMapTileLayer` - 瓦片图层
- `HqMapVectorLayer` - 矢量图层
- `HqMapImageLayer` - 图片图层
- `HqMapWmsLayer` - WMS 图层
- `HqMapGroupTileLayer` - 瓦片图层组
- `HqMapParticleLayer` - 粒子图层

### 几何图形
- `HqMapMarker` - 标记点
- `HqMapLineString` - 线
- `HqMapPolygon` - 多边形
- `HqMapCircle` - 圆形
- `HqMapRectangle` - 矩形
- `HqMapEllipse` - 椭圆
- `HqMapSector` - 扇形
- `HqMapLabel` - 标签
- `HqMapTextBox` - 文本框

### 控件
- `HqMapZoom` - 缩放控件
- `HqMapScale` - 比例尺
- `HqMapCompass` - 指南针
- `HqMapOverview` - 鹰眼图
- `HqMapLayerSwitcher` - 图层切换器
- `HqMapToolbar` - 工具栏
- `HqMapPanel` - 面板
- `HqMapSearch` - 搜索

### 工具
- `HqMapDrawTool` - 绘制工具
- `HqMapDistanceTool` - 测距工具
- `HqMapAreaTool` - 测面工具

### UI 组件
- `HqMapInfoWindow` - 信息窗口
- `HqMapMenu` - 右键菜单
- `HqMapTooltip` - 提示框

### 插件
- `HqMapMarkerClusterLayer` - 点聚合图层
- `HqMapUiMarkerClusterLayer` - UI 点聚合图层
- `HqMapRoutePlayer` - 路线播放器

## 开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建文档
pnpm build:doc

# 构建组件库
pnpm build
```

## 许可证

MIT
