---
sidebarDepth: 0
---

# hq-map-ui-marker

<example file="map/base/ui/marker" />

## Props

#### options 支持 hq-map-ui-marker 的全部属性

:::warning
属性优先级: defaultProps < options < 实际传入的 props
:::
| 属性名 | 描述 | 类型 | 默认值 | 备注 |
| ------------- | ---------------- | --------- | ------- | ----- |
| eventsPropagation | 是否阻止全部事件冒泡 | Boolean | false | |
| eventsToStop | 是否阻止全部事件冒泡 | Boolean | false | |
| dx | x 轴偏移 | Number | 0 | |
| dy | y 轴便宜 | Number | 0 | |
| autoPan | - | Boolean | false | |
| autoPanDuration | - | Boolean | false | |
| single | 弹窗是否为单例 | Boolean | true | |
| animation | 弹窗显隐动画 | string | | fade \| scale \| fade,scale |
| animationDuration | 动画持续时长 | Number | 300 | |
| pitchWithMap | 是否随着地图倾斜 | Boolean | false | |
| rotateWithMap | 是否随着地图旋转 | Boolean | false | |

## Events

| 事件名 | 参数 | 说明 |
| ------ | ---- | ---- |

## Methods

| 方法名 | 参数 | 返回值 | 说明 |
| ------ | ---- | ------ | ---- |

## slots

| slot 名字 | 说明        |
| --------- | ----------- |
| default   | marker 内容 |
