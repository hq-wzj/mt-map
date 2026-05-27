<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { Ellipse } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import pathMixins from '../../mixins/path'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'HqMapEllipse',

  mixins: [mapMixins, optionsMixins, geometryMixins, pathMixins],

  props: {
    coordinates: {
      type: [Array, Object],
      required: true,
    },
    width: {
      type: Number,
      required: true,
    },
    height: {
      type: Number,
      required: true,
    },
    numberOfShellPoints: {
      type: Number,
      default: 60,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!this.coordinates)
        throw new Error('ellipse coordinates can not be empty')
      if (this.width === null || this.width === undefined)
        throw new Error('ellipse width can not be empty')
      if (this.height === null || this.height === undefined)
        throw new Error('ellipse height can not be empty')

      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new Ellipse(
        this.coordinates,
        this.width,
        this.height,
        omit(mergeProps(this), ['coordinates', 'width', 'height'])
      )

      bindEvent(this.geometry, this, ['ready'])
      watchProps(this, this.geometry, [])

      this.geometry.addTo(this.layer)

      this.ready = true
      this.$nextTick(() => {
        this.$emit('ready', this.geometry, this.layer, this.map)
      })
    },
  },
}
</script>
