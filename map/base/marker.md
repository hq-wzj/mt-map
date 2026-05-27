---
sidebarDepth: 0
---

# hq-map-marker

:::warning
hq-map-marker 需要提供一个 hq-map-vector-layer 父级, 如果需要直接在地图上显示可以使用 hq-map-ui-marker
:::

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
                file: 'map/base/geometry/marker/marker',
            },            
            {
                name: '图片标注',
                file: 'map/base/geometry/marker/image-marker/image-marker',
            },
            {
                name: '多图片标注',
                file: 'map/base/geometry/marker/muti-image-marker/muti-image-marker',
            },
            {
                name: '矢量标注',
                file: 'map/base/geometry/marker/vector-marker/vector-marker',
            },
            {
                name: '矢量标注模式填充',
                file: 'map/base/geometry/marker/vector-marker-pattern/vector-marker-pattern',
            },
            {
                name: '矢量标注渐变填充',
                file: 'map/base/geometry/marker/vector-marker-gradient/vector-marker-gradient',
            },
            {
                name: 'SVG矢量标注',
                file: 'map/base/geometry/marker/vector-marker-svg-path/vector-marker-svg-path',
            },
            {
                name: '标注水平和垂直对齐',
                file: 'map/base/geometry/marker/marker-alignment/marker-alignment',
            },
            {
                name: '旋转标注',
                file: 'map/base/geometry/marker/marker-rotate/marker-rotate',
            },
            {
                name: '文字标注',
                file: 'map/base/geometry/marker/text-marker/text-marker',
            },
            {
                name: '旋转文字标注',
                file: 'map/base/geometry/marker/text-marker/text-marker-rotate',
            },
            {
                name: '带文字的图片标注',
                file: 'map/base/geometry/marker/image-marker/image-marker-text',
            },
            {
                name: '组合样式',
                file: 'map/base/geometry/marker/marker-composite-symbol/marker-composite-symbol',
            },
        ],
      };
    },
  };
</script>

## Props

#### options 支持 hq-map-marker 除 coordinates 的全部属性

:::warning
属性优先级: defaultProps < options < 实际传入的 props
:::
| 属性名 | 描述 | 类型 | 默认值 | 备注 |
| ------------- | ---------------- | --------- | ------- | ----- |
| coordinates | geometry 坐标 | Array \| Object | | required |
| symbol | marker symbol | Object | null | |
| properties | icon properties | Object | null | |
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
