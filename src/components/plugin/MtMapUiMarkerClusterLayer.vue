<template>
  <div></div>
</template>

<script>
import { UiMarkerClusterLayer } from '../../maptalks/plugin/uimarkercluster'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import layerMixins from '../../mixins/layer'
import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'MtMapUiMarkerClusterLayer',

  mixins: [mapMixins, optionsMixins, layerMixins],

  props: {
    minZoom: {
      type: Number,
      default: 0,
    },
    maxZoom: {
      type: Number,
      default: 18,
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

      this._layer = new UiMarkerClusterLayer(this.id, this.mergeOptions)

      bindEvent(this._layer, this, [])
      watchProps(this, this._layer, [])

      this._layer.addTo(this.map)

      this.$emit('ready', this._layer, this.map)
    },

    getMarkers() {
      return this._layer.getMarkers()
    },

    getIndex() {
      return this._layer.getIndex()
    },

    setData(geojson) {
      return this._layer.setData(geojson)
    },

    clear() {
      return this._layer.clear()
    },
  },
}
</script>
