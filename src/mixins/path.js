export default {
  props: {
    smoothness: {
      type: Number,
      default: 0,
    },
    enableClip: {
      type: Boolean,
      default: true,
    },
    enableSimplify: {
      type: Boolean,
      default: true,
    },
    simplifyTolerance: {
      type: Number,
      default: 2,
    },
    symbol: {
      type: Object,
      defualt: () => ({
        lineColor: '#000',
        lineWidth: 2,
        lineOpacity: 1,

        polygonFill: '#fff', //default color in cartoCSS
        polygonOpacity: 1,
        opacity: 1,
      }),
    },
  },
}
