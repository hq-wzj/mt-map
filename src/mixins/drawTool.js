export default {
  props: {
    mode: {
      type: String,
      default: null, //Point, LineString, Polygon, Circle, Ellipse, Rectangle, ArcCurve, QuadBezierCurve, CubicBezierCurve
    },
    once: {
      type: Boolean,
      default: false,
    },
    symbol: {
      type: Object,
      default: null,
    },
    autoPanAtEdge: {
      type: Boolean,
      default: false,
    },
    blockGeometryEvents: {
      type: Boolean,
      default: false,
    },
  },
}
