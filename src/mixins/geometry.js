export default {
  inject: ['layerProvide'],

  props: {
    id: {
      type: [String, Number],
      default: null,
    },
    visible: {
      type: Boolean,
      default: true,
      custom: true,
    },
    editable: {
      type: Boolean,
      default: true,
    },
    interactive: {
      type: Boolean,
      default: true,
    },
    cursor: {
      type: String,
      default: null,
    },
    measure: {
      type: String,
      default: 'EPSG:4326',
    },
    draggable: {
      type: Boolean,
      default: false,
    },
    dragShadow: {
      type: Boolean,
      default: true,
    },
    dragOnAxis: {
      type: [Boolean, String],
      default: null,
    },
    zIndex: {
      type: Number,
      default: null,
    },
    antiMeridian: {
      type: Boolean,
      default: false,
    },

    defaultProjection: {
      type: String,
      default: 'EPSG:4326',
    },
    symbol: {
      type: Object,
      default: null,
    },
    properties: {
      type: Object,
      default: null,
    },
  },

  computed: {
    layer() {
      return this.layerProvide && this.layerProvide.layer
    },
  },

  data() {
    return {
      ready: false,
    }
  },

  beforeCreate() {
    this.geometry = null
  },

  destroyed() {
    if (this.geometry) {
      this.geometry.remove()
      this.geometry = null
    }
  },

  methods: {
    setVisible(val) {
      if (val && this.geometry) {
        this.geometry.show()
      }
      if (!val && this.geometry) {
        this.geometry.hide()
      }
    },

    getLayer() {
      return this.layer
    },

    getMap() {
      return this.map
    },

    getGeometry() {
      return this.geometry
    },
  },
}
