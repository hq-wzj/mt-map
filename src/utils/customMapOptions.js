import { Marker, LineString, DrawTool, DistanceTool, AreaTool } from 'maptalks'

Marker.mergeOptions({
  symbol: {
    markerType: 'path',
    markerPath: [
      {
        path: 'M8 23l0 0 0 0 0 0 0 0 0 0c-4,-5 -8,-10 -8,-14 0,-5 4,-9 8,-9l0 0 0 0c4,0 8,4 8,9 0,4 -4,9 -8,14z M3,9 a5,5 0,1,0,0,-0.9Z',
        fill: '#DE3333',
      },
    ],
    markerPathWidth: 16,
    markerPathHeight: 23,
    markerWidth: 24,
    markerHeight: 34,
  },
  hitTestForEvent: false,
})

const PathOptions = {
  smoothness: 0,
  enableClip: true,
  enableSimplify: true,
  simplifyTolerance: 2,
  symbol: {
    lineColor: '#000',
    lineWidth: 2,
    lineOpacity: 1,

    polygonFill: '#fff', //default color in cartoCSS
    polygonOpacity: 1,
    opacity: 1,
  },
}

LineString.mergeOptions({
  ...PathOptions,
  arrowStyle: null,
  arrowPlacement: 'vertex-last', //vertex-first, vertex-last, vertex-firstlast, point
})

DrawTool.mergeOptions({
  symbol: {
    lineColor: '#000',
    lineWidth: 2,
    lineOpacity: 1,
    polygonFill: '#fff',
    polygonOpacity: 0.3,
  },
  doubleClickZoom: false,
  mode: null,
  once: false,
  autoPanAtEdge: false,
  ignoreMouseleave: true,
  blockGeometryEvents: false,
})

DistanceTool.mergeOptions({
  decimalPlaces: 2,
  mode: 'LineString',
  language: 'zh-CN', //'en-US'
  metric: true,
  imperial: false,
  symbol: {
    lineColor: '#000',
    lineWidth: 3,
    lineOpacity: 1,
  },
  vertexSymbol: {
    markerType: 'ellipse',
    markerFill: '#fff',
    markerLineColor: '#000',
    markerLineWidth: 3,
    markerWidth: 11,
    markerHeight: 11,
  },
  labelOptions: {
    textSymbol: {
      textFaceName: 'monospace',
      textLineSpacing: 1,
      textHorizontalAlignment: 'right',
      textDx: 15,
    },
    boxStyle: {
      padding: [6, 2],
      symbol: {
        markerType: 'square',
        markerFill: '#fff',
        markerFillOpacity: 0.9,
        markerLineColor: '#b4b3b3',
      },
    },
  },
  clearButtonSymbol: [
    {
      markerType: 'square',
      markerFill: '#fff',
      markerLineColor: '#b4b3b3',
      markerLineWidth: 2,
      markerWidth: 15,
      markerHeight: 15,
      markerDx: 20,
    },
    {
      markerType: 'x',
      markerWidth: 10,
      markerHeight: 10,
      markerDx: 20,
    },
  ],
})

AreaTool.mergeOptions({
  mode: 'Polygon',
  symbol: {
    lineColor: '#000000',
    lineWidth: 2,
    lineOpacity: 1,
    lineDasharray: '',
    polygonFill: '#ffffff',
    polygonOpacity: 0.5,
  },
})
