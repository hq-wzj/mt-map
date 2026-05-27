<template>
  <div class="hq-map">
    <div
      ref="map"
      class="hq-map__instance"
    ></div>
    <slot v-if="ready"></slot>
  </div>
</template>

<script>
import Vue from 'vue'
import { Map } from 'maptalks'

import optionsMixins from '../mixins/options'
import { bindEvent, mergeProps, watchProps } from '../utils'

export default {
  name: 'HqMap',

  mixins: [optionsMixins],

  provide() {
    return {
      mapProvide: this._mapProvide,
    }
  },

  props: {
    center: {
      type: [Object, Array],
      default: () => [0, 0],
      custom: true,
    },
    zoom: {
      type: Number,
      default: 0,
      custom: true,
    },
    baseLayer: {
      type: Object,
      default: null,
    },
    layers: {
      type: Array,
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
    spatialReference: {
      type: Object,
      default: null,
    },
    maxExtent: {
      type: Object,
      default: null,
    },
    centerCross: {
      type: Boolean,
      default: false,
    },
    seamlessZoom: {
      type: Boolean,
      default: true,
    },
    zoomInCenter: {
      type: Boolean,
      default: false,
    },
    zoomOrigin: {
      type: Array,
      default: null,
    },
    zoomAnimation: {
      type: Boolean,
      default: true,
    },
    zoomAnimationDuration: {
      type: Number,
      default: 330,
    },
    panAnimation: {
      type: Boolean,
      default: true,
    },
    panAnimationDuration: {
      type: Number,
      default: 600,
    },
    rotateAnimation: {
      type: Boolean,
      default: true,
    },
    rotateAnimationDuration: {
      type: Number,
      default: 800,
    },
    zoomable: {
      type: Boolean,
      default: true,
    },
    enableInfoWindow: {
      type: Boolean,
      default: true,
    },
    hitDetect: {
      type: Boolean,
      default: true,
    },
    hitDetectLimit: {
      type: Number,
      default: 5,
    },
    fpsOnInteracting: {
      type: Number,
      default: 25,
    },
    layerCanvasLimitOnInteracting: {
      type: Number,
      default: -1,
    },
    fixCenterOnResize: {
      type: Boolean,
      default: true,
    },
    maxPitch: {
      type: Number,
      default: 80,
    },
    maxVisualPitch: {
      type: Number,
      default: 70,
    },
    viewHistory: {
      type: Boolean,
      default: true,
    },
    viewHistoryCount: {
      type: Number,
      default: 10,
    },
    draggable: {
      type: Boolean,
      default: true,
    },
    dragPan: {
      type: Boolean,
      default: true,
    },
    dragRotate: {
      type: Boolean,
      default: true,
    },
    dragPitch: {
      type: Boolean,
      default: true,
    },
    dragRotatePitch: {
      type: Boolean,
      default: true,
    },
    touchGesture: {
      type: Boolean,
      default: true,
    },
    touchZoom: {
      type: Boolean,
      default: true,
    },
    touchRotate: {
      type: Boolean,
      default: true,
    },
    touchPitch: {
      type: Boolean,
      default: true,
    },
    touchZoomRotate: {
      type: Boolean,
      default: false,
    },
    doubleClickZoom: {
      type: Boolean,
      default: true,
    },
    scrollWheelZoom: {
      type: Boolean,
      default: true,
    },
    geometryEvents: {
      type: Boolean,
      default: true,
    },
    clickTimeThreshold: {
      type: Number,
      default: 280,
    },
    control: {
      type: Boolean,
      default: true,
    },
    attribution: {
      type: [Object, Boolean],
      default: false,
    },
    zoomControl: {
      type: [Object, Boolean],
      default: false,
    },
    scaleControl: {
      type: [Object, Boolean],
      default: false,
    },
    layerSwitcherControl: {
      type: [Object, Boolean],
      default: false,
    },
    overviewControl: {
      type: [Object, Boolean],
      default: false,
    },
    fog: {
      type: Boolean,
      default: true,
    },
    fogColor: {
      type: Array,
      default: () => [233, 233, 233],
    },
    renderer: {
      type: String,
      default: 'canvas',
    },
    devicePixelRatio: {
      type: Number,
      default: null,
    },
    heightFactor: {
      type: Number,
      default: 1,
    },
    cameraInfiniteFar: {
      type: Boolean,
      default: false,
    },
    stopRenderOnOffscreen: {
      type: Boolean,
      default: true,
    },
  },

  beforeCreate() {
    this._mapProvide = Vue.observable({ map: null, toolSet: new Set() })
  },

  data() {
    return {
      ready: false,
    }
  },

  watch: {
    center: {
      handler(val) {
        if (!this._map.isInteracting()) {
          this.setCenter(val)
        }
      },
    },
    zoom: {
      handler(val, oldVal) {
        if (val !== oldVal) {
          this.setZoom(val)
        }
      },
    },
  },

  mounted() {
    this._create()
  },

  destroyed() {
    if (this._mapProvide) {
      if (this._mapProvide.toolSet) {
        this._mapProvide.toolSet.clear()
        this._mapProvide.toolSet = null
      }
      this._mapProvide.map = null
      this._mapProvide = null
    }

    if (this._map) {
      this._map.remove()
      this._map = null
    }
  },

  methods: {
    _create() {
      if (this._map) {
        this._map.remove()
      }

      this._map = new Map(this.$refs.map, mergeProps(this))

      bindEvent(this._map, this, ['ready', 'update:center', 'update:zoom'])
      watchProps(this, this._map, ['center', 'zoom'])

      this._handleEvent()

      this._mapProvide.map = this._map
      this.ready = true

      this.$nextTick(() => {
        this.$emit('ready', this._map)
      })
    },

    _handleEvent() {
      this._map.on('moving', this._handleMovingEvent)
      this._map.on('zoomend', this._handleZoomendEvent)

      this.$once('hook:beforeDestroy', () => {
        this._map.off('moving', this._handleMovingEvent)
        this._map.off('zoomend', this._handleZoomendEvent)
      })
    },

    _handleMovingEvent() {
      let center = this._map.getCenter()
      if (Array.isArray(this.center)) {
        center = [center.x, center.y]
      }
      this.$emit('update:center', center)
    },

    _handleZoomendEvent() {
      this.$emit('update:zoom', this._map.getZoom())
    },

    getMap() {
      return this._map
    },

    setCenter(val, padding) {
      this._map.setCenter(val, padding)
      return this
    },

    setZoom(val, options) {
      this._map.setZoom(val, options)
      return this
    },

    setView(view) {
      this._map.setView(view)
      return this
    },
  },
}
</script>
