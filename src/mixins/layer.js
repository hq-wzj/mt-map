export default {
  props: {
    id: {
      type: [String, Number],
      required: true,
    },
    visible: {
      type: Boolean,
      default: true,
      custom: true,
    },
    attribution: {
      type: String,
      default: null,
    },
    minZoom: {
      type: Number,
      default: null,
    },
    maxZoom: {
      type: Number,
      default: null,
    },
    opacity: {
      type: Number,
      default: 1,
    },
    zIndex: {
      type: Number,
      default: null,
    },
    hitDetect: {
      type: Boolean,
      default: true,
    },
    renderer: {
      type: String,
      default: 'canvas',
    },
    globalCompositeOperation: {
      type: String,
      default: null,
    },
    debug: {
      type: Boolean,
      default: false,
    },
    debugOutline: {
      type: String,
      default: '#0f0',
    },
    cssFilter: {
      type: String,
      default: null,
    },
    forceRenderOnMoving: {
      type: Boolean,
      default: true,
    },
    forceRenderOnZooming: {
      type: Boolean,
      default: true,
    },
    forceRenderOnRotating: {
      type: Boolean,
      default: true,
    },
    collisionScope: {
      type: String,
      default: 'layer',
    },
  },

  destroyed() {
    if (this._layer) {
      this._layer.remove()
      delete this._layer
    }
  },

  methods: {
    _addTo() {
      if (this.$parent._isGroupTileLayer) {
        this.$parent._layer.addLayer(this._layer)
      } else {
        this.base
          ? this.map.setBaseLayer(this._layer)
          : this._layer.addTo(this.map)
      }
    },

    setVisible(val) {
      if (!this._layer) return this

      if (val) {
        this._layer.show()
      } else {
        this._layer.hide()
      }
      return this
    },

    getLayer() {
      return this._layer
    },

    getMap() {
      return this.map
    },
  },
}
