export default {
  props: {
    once: {
      type: Boolean,
      default: false,
    },
    decimalPlaces: {
      type: Number,
      default: 2,
    },
    language: {
      type: String,
      default: 'zh-CN',
    },
    metric: {
      type: Boolean,
      default: true,
    },
    imperial: {
      type: Boolean,
      default: false,
    },
    vertexSymbol: {
      type: Object,
      default: () => ({
        markerType: 'ellipse',
        markerFill: '#fff',
        markerLineColor: '#000',
        markerLineWidth: 3,
        markerWidth: 11,
        markerHeight: 11,
      }),
    },
    labelOptions: {
      type: Object,
      default: () => ({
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
      }),
    },
    clearButtonSymbol: {
      type: Array,
      default: () => [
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
    },
  },
}
