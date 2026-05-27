---
sidebarDepth: 0
---

# hq-map-polygon

<el-tabs v-model="activeName" tab-position="right">
<el-tab-pane :label="item.name" :name="item.name" v-for="item in list">
<example v-if="activeName==item.name" :file="item.file" />
</el-tab-pane>
</el-tabs>

<script>
  export default {
    data() {
      return {
        activeName: '基础属性',
        list: [
            {
                name: '基础属性',
                file: 'map/base/geometry/polygon/polygon',
            },          
            {
                name: '面样式',
                file: 'map/base/geometry/polygon/polygon-symbol/polygon-symbol',
            },
            {
                name: '面的模式填充',
                file: 'map/base/geometry/polygon/polygon-pattern/polygon-pattern',
            },
            {
                name: '面的渐变填充',
                file: 'map/base/geometry/polygon/polygon-gradient/polygon-gradient',
            },
            {
                name: '面的端点样式',
                file: 'map/base/geometry/polygon/polygon-vertex-marker/polygon-vertex-marker',
            },
        ],
      };
    },
  };
</script>

## Props

#### options 支持 hq-map-polygon 除 coordinates 的全部属性

:::warning
属性优先级: defaultProps < options < 实际传入的 props
:::
| 属性名 | 描述 | 类型 | 默认值 | 备注 |
| ------------- | ---------------- | --------- | ------- | ----- |
| coordinates | geometry 坐标 | Array | | required |
| smoothness | 线平滑处理 | Number | 0 | |
| enableSimplify | 渲染前是否简化路径 | Boolean | true | |
| simplifyTolerance | 简化路径程度 | Number | 2 | |
| simplifyTolerance | 简化路径程度 | Number | 2 | |
| enableClip | 是否根据当前地图范围裁剪路径 | Boolean | true | |
| enableClip | 是否根据当前地图范围裁剪路径 | Boolean | true | |
| symbol | 路径 symbol | Object | null | |
| id | geometry id | String \| Number | null | |
| visible | geometry 显隐 | Boolean | true | |
| editable | geometry 是否可编辑 | Boolean | true | |
| interactive | geometry 是否可交互 | Boolean | true | |
| cursor | geometry 鼠标进入样式 | String | null | |
| measure | geometry 测量方式 | String | EPSG:4326 | |
| draggable | geometry 是否可拖动 | String | false | 字符串 boolean |
| dragShadow | geometry 拖动时是否显示阴影 | Boolean | true | |
| dragOnAxis | geometry 拖动方向 | Boolean | null | |
| zIndex | geometry zIndex | Number | null | |
| options | geometry options | Object | {} | |

## Events

| 事件名 | 参数                       | 说明                               |
| ------ | -------------------------- | ---------------------------------- |
| ready  | marker, layer, mapInstance | geometry 已准备好,可以获取图层实例 |

## Methods

| 方法名      | 参数 | 返回值   | 说明               |
| ----------- | ---- | -------- | ------------------ |
| getLayer    | -    | layer    | 获取图层实例       |
| getMap      | -    | map      | 获取地图实例       |
| getGeometry | -    | geometry | 获取 geometry 实例 |

## slots

| slot 名字 | 说明                               |
| --------- | ---------------------------------- |
| default   | geometry 子元素, eg: c-info-window |
