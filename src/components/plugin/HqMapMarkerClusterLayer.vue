<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { ClusterLayer } from '../../maptalks/plugin/markercluster'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import layerMixins from '../../mixins/layer'
import vectorLayerMixins from '../../mixins/vectorLayer'
import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'HqMapMarkerClusterLayer',

  mixins: [mapMixins, optionsMixins, layerMixins, vectorLayerMixins],

  props: {
    maxClusterRadius: {
      type: Number,
      default: 160,
    },
    textSumProperty: {
      type: Object,
      default: null,
    },
    symbol: {
      type: Object,
      default: null,
    },
    drawClusterText: {
      type: Boolean,
      default: true,
    },
    textSymbol: {
      type: Object,
      default: null,
    },
    animation: {
      type: Boolean,
      defualt: true,
    },
    animationDuration: {
      type: Number,
      default: 450,
    },
    maxClusterZoom: {
      type: Number,
      default: null,
    },
    noClusterWithOneMarker: {
      type: Boolean,
      defualt: true,
    },
    forceRenderOnZooming: {
      type: Boolean,
      defualt: true,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!this.id) throw new Error('layer id can not be null')

      if (this.map.getLayer(this.id)) {
        return (this._layer = this.map.getLayer(this.id))
      }

      this._layer = new ClusterLayer(
        this.id,
        this.geometries,
        omit(this.mergeOptions, [...this._omitProps])
      )

      bindEvent(this._layer, this, [...this._omitEvents])
      watchProps(this, this._layer, [...this._omitWatchProps])

      this._layer.addTo(this.map)

      this._layerProvide.layer = this._layer

      this.ready = true
      this.$nextTick(() => {
        this.$emit('ready', this._layer, this.map)
      })
    },

    identify(coordinate, options) {
      if (!this._layer) return null

      return this._layer.identify(coordinate, options)
    },
  },
}
</script>
