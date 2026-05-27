<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { VectorLayer } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import layerMixins from '../../mixins/layer'
import vectorLayerMixins from '../../mixins/vectorLayer'
import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'MtMapVectorLayer',

  mixins: [mapMixins, optionsMixins, layerMixins, vectorLayerMixins],

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!this.id) throw new Error('layer id can not be null')

      if (this.map.getLayer(this.id)) {
        return (this._layer = this.map.getLayer(this.id))
      }

      this._layer = new VectorLayer(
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
  },
}
</script>
