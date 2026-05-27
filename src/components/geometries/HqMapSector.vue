<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { Sector } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import pathMixins from '../../mixins/path'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'HqMapSector',

  mixins: [mapMixins, optionsMixins, geometryMixins, pathMixins],

  props: {
    coordinates: {
      type: [Array, Object],
      required: true,
    },
    radius: {
      type: Number,
      required: true,
    },
    startAngle: {
      type: Number,
      required: true,
    },
    endAngle: {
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
        throw new Error('sector coordinates can not be empty')
      if (this.radius === null || this.radius === undefined)
        throw new Error('sector radius can not be empty')
      if (this.startAngle === null || this.startAngle === undefined)
        throw new Error('sector startAngle can not be empty')
      if (this.endAngle === null || this.endAngle === undefined)
        throw new Error('sector endAngle can not be empty')

      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new Sector(
        this.coordinates,
        this.radius,
        this.startAngle,
        this.endAngle,
        omit(mergeProps(this), [
          'coordinates',
          'radius',
          'startAngle',
          'endAngle',
        ])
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
