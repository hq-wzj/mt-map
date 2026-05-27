module.exports = {
  sidebar: {
    title: 'Map 地图',
    path: '/component/map/',
    children: [
      {
        title: '基础组件',
        collapsable: false,
        children: [
          // Base
          {
            title: 'Base',
            collapsable: false,
            children: ['/component/map/base/map'],
          },
          // Layers
          {
            title: 'Layers',
            collapsable: false,
            children: [
              '/component/map/base/tile-layer',
              '/component/map/base/group-tile-layer',
              '/component/map/base/vector-layer',
              '/component/map/base/wms-layer',
              '/component/map/base/image-layer',
              '/component/map/base/particle-layer',
            ],
          },
          // Control
          {
            title: 'Control',
            collapsable: false,
            children: [
              '/component/map/base/layer-switcher',
              '/component/map/base/panel',
              '/component/map/base/toolbar',
              '/component/map/base/overview',
              '/component/map/base/zoom',
              '/component/map/base/scale',
              '/component/map/base/compass',
              '/component/map/base/attribution',
              '/component/map/base/search',
            ],
          },
          // UI
          {
            title: 'UI',
            collapsable: false,
            children: [
              '/component/map/base/info-window',
              '/component/map/base/ui-marker',
              '/component/map/base/menu',
              '/component/map/base/tooltip',
            ],
          },
          // Geometry
          {
            title: 'Geometry',
            collapsable: false,
            children: [
              '/component/map/base/marker',
              '/component/map/base/line-string',
              '/component/map/base/polygon',
              '/component/map/base/rectangle',
              '/component/map/base/circle',
              '/component/map/base/ellipse',
              '/component/map/base/sector',
              '/component/map/base/textbox',
              '/component/map/base/label',
            ],
          },
          // MultiGeometries
          {
            title: 'MultiGeometries',
            collapsable: false,
            children: [
              '/component/map/base/multi-line-string',
              '/component/map/base/multi-point',
              '/component/map/base/multi-polygon',
            ],
          },
          // Tool
          {
            title: 'Tool',
            collapsable: false,
            children: [
              '/component/map/base/draw-tool',
              '/component/map/base/distance-tool',
              '/component/map/base/area-tool',
            ],
          },
          // Plugin
          {
            title: 'Plugin',
            collapsable: false,
            children: [
              '/component/map/plugin/uimarker-cluster-layer',
              '/component/map/plugin/marker-cluster-layer',
              '/component/map/plugin/route-player',
            ],
          },
        ],
      },
      {
        title: '复杂组件',
        collapsable: false,
        children: [
          '/component/map/business/map',
        ],
      },
    ],
  },
}
