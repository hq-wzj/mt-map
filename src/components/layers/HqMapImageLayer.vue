<template>
  <div></div>
</template>

<script>
import { ImageLayer } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import layerMixins from '../../mixins/layer'

import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'HqMapImageLayer',

  mixins: [mapMixins, layerMixins, optionsMixins],

  props: {
    images: {
      type: Array,
      default: null,
    },
    crossOrigin: {
      type: String,
      default: null,
    },
    renderer: {
      type: String,
      default: 'gl',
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

      this._layer = new ImageLayer(
        this.id,
        this.images,
        omit(mergeProps(this), ['id', 'images'])
      )

      bindEvent(this._layer, this, ['ready'])
      watchProps(this, this._layer, [])

      this._layer.addTo(this.map)

      this.$emit('ready', this._layer, this.map)
    },
  },
}
</script>
