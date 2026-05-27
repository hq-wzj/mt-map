<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { GroupTileLayer } from 'maptalks'

import optionsMixins from '../../mixins/options'
import mapMixins from '../../mixins/map'
import layerMixins from '../../mixins/layer'

import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'HqMapGroupTileLayer',

  mixins: [optionsMixins, mapMixins, layerMixins],

  props: {
    layers: {
      type: Array,
      default: null,
      custom: true,
    },

    base: {
      type: Boolean,
      default: false,
      custom: true,
    },

    renderer: {
      type: String,
      default: 'gl',
    },
  },

  data() {
    return {
      ready: false,
    }
  },

  watch: {
    layers: {
      handler(val) {
        if (this.layer) {
          this._layer.clearLayers()
          this.addLayer(val)
        }
      },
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

      this._layer = new GroupTileLayer(
        this.id,
        this.layers,
        omit(
          mergeProps(this),
          this.tileSystem ? ['id', 'layers'] : ['id', 'layers', 'tileSystem']
        )
      )

      bindEvent(this._layer, this, ['ready'])
      watchProps(this, this._layer, ['layers'])

      this._addTo()

      this._isGroupTileLayer = true

      this.ready = true
      this.$nextTick(() => {
        this.$emit('ready', this._layer, this.map)
      })
    },

    addLayer(layers) {
      if (!Array.isArray(layers)) {
        layers = [layers]
      }

      this._layer.addLayer(layers)
    },
  },
}
</script>
