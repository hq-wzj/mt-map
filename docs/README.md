---
home: true
heroText: MT Map
heroImage: /logo.png
tagline: 基于 Vue 2 和 MapTalks 的地图组件库
actionText: 快速开始 →
actionLink: /component/
features:
    - title: 🗺️ 高性能
      details: 基于 MapTalks 地图引擎，支持海量数据渲染
    - title: 🧩 组件丰富
      details: 提供地图、图层、几何图形、控件等完整组件体系
    - title: 📦 易于使用
      details: 开箱即用，支持按需加载，完善的文档和示例
footer: MIT Licensed | Copyright © 2024
---

## 快速开始

```bash
npm install mt-map
```

```vue
<template>
    <mt-map
        :center="[116.4074, 39.9042]"
        :zoom="12"
    >
        <mt-map-tile-layer :url-template="urlTemplate" />
    </mt-map>
</template>

<script>
export default {
    data() {
        return {
            urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        }
    },
}
</script>
```
