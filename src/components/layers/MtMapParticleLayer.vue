<template>
  <div></div>
</template>

<script>
import { ParticleLayer } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import layerMixins from '../../mixins/layer'
import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'MtMapParticleLayer',

  mixins: [mapMixins, optionsMixins, layerMixins],

  props: {
    animation: {
      type: Boolean,
      default: true,
    },
    doubleBuffer: {
      type: Boolean,
      default: false,
    },
    fps: {
      type: Number,
      default: 1000 / 16,
    },
    getParticles: {
      type: Function,
      default: () => {},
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

      this._layer = new ParticleLayer(
        this.id,
        omit(mergeProps(this), ['id', 'getParticles'])
      )
      bindEvent(this._layer, this, ['ready'])
      watchProps(this, this._layer, 'getParticles')

      this._layer.getParticles = this.getParticles

      this._layer.addTo(this.map)

      this.$emit('ready', this._layer, this.map)
    },
  },
}
</script>
