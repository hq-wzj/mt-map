<template>
  <div></div>
</template>

<script>
import { TileLayer } from 'maptalks'

import optionsMixins from '../../mixins/options'
import mapMixins from '../../mixins/map'
import layerMixins from '../../mixins/layer'

import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'HqMapTileLayer',

  mixins: [optionsMixins, mapMixins, layerMixins],

  props: {
    urlTemplate: {
      type: [String, Function],
      required: true,
    },
    subdomains: {
      type: Array,
      default: null,
    },
    spatialReference: {
      type: Object,
      default: null,
    },
    tileSize: {
      type: Array,
      default: () => [256, 256],
    },
    offset: {
      type: [Array, Function],
      default: () => [0, 0],
    },
    tileSystem: {
      type: Array,
      default: null,
    },
    maxAvailableZoom: {
      type: Number,
      default: null,
    },
    repeatWorld: {
      type: Boolean,
      default: true,
    },
    background: {
      type: Boolean,
      default: true,
    },
    backgroundZoomDiff: {
      type: Number,
      default: 6,
    },
    placeholder: {
      type: [Boolean, Function],
      default: false,
    },
    fragmentShader: {
      type: String,
      default: null,
    },
    crossOrigin: {
      type: String,
      default: null,
    },
    fadeAnimation: {
      type: Boolean,
      default: true,
    },
    fadeDuration: {
      type: Number,
      default: 167,
    },
    renderer: {
      type: String,
      default: 'gl',
    },
    maxCacheSize: {
      type: Number,
      default: 256,
    },
    cascadeTiles: {
      type: Boolean,
      default: true,
    },
    zoomOffset: {
      type: Number,
      default: 0,
    },
    tileRetryCount: {
      type: Number,
      default: 3,
    },
    errorUrl: {
      type: String,
      default: null,
    },
    customTags: {
      type: Object,
      default: null,
    },
    decodeImageInWorker: {
      type: Boolean,
      default: false,
    },
    token: {
      type: String,
      default: null,
    },
    fetchOptions: {
      type: Object,
      default: () => ({}),
    },
    base: {
      type: Boolean,
      default: false,
      custom: true,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!this.id) throw new Error('layer id can not be null')
      if (!this.urlTemplate)
        throw new Error('tile-layer urlTemplate can not be null')

      if (this.map.getLayer(this.id)) {
        return (this._layer = this.map.getLayer(this.id))
      }

      this._layer = new TileLayer(
        this.id,
        omit(mergeProps(this), this.tileSystem ? 'id' : ['id', 'tileSystem'])
      )

      bindEvent(this._layer, this, ['ready'])
      watchProps(this, this._layer, [])

      this._addTo()

      this.$emit('ready', this._layer, this.map)
    },
  },
}
</script>
