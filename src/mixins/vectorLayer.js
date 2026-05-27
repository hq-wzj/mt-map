import Vue from 'vue'
import { bindEvent } from '../utils'

export default {
  provide() {
    return {
      layerProvide: this._layerProvide,
    }
  },

  props: {
    geometries: {
      type: [Array, Object],
      default: null,
      custom: true,
    },
    enableSimplify: {
      type: Boolean,
      default: true,
    },
    cursor: {
      type: String,
      default: 'default',
    },
    geometryEvents: {
      type: Boolean,
      default: true,
    },
    defaultIconSize: {
      type: Array,
      default: () => [20, 20],
    },
    enableAltitude: {
      type: Boolean,
      default: false,
    },
    altitudeProperty: {
      type: String,
      default: 'altitude',
    },
    drawAltitude: {
      type: Boolean,
      default: false,
    },
    sortByDistanceToCamera: {
      type: Boolean,
      default: false,
    },
    roundPoint: {
      type: Boolean,
      default: false,
    },
    altitude: {
      type: Number,
      default: 0,
    },
    geometryEventTolerance: {
      type: Number,
      default: 1,
    },
    drawImmediate: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      ready: false,
    }
  },

  watch: {
    geometries: {
      handler(val) {
        if (this._layer) {
          this._layer.clear()
          this.addGeometry(val)
        }
      },
    },
  },

  beforeCreate() {
    this._layerProvide = Vue.observable({ layer: null })
    this._omitProps = ['id', 'geometries']
    this._omitEvents = ['ready']
    this._omitWatchProps = ['geometries']
  },

  destroyed() {
    if (this._layerProvide) {
      this._layerProvide.layer = null
      delete this._layerProvide
    }
    if (this._layer) {
      this._layer.remove()
      delete this._layer
    }
  },

  methods: {
    addGeometry(geometries, fitView) {
      if (!this._layer) return this

      this._layer.addGeometry(geometries, fitView)
      return this
    },
  },
}
