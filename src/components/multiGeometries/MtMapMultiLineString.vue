<template>
  <div v-if="ready"></div>
</template>

<script>
import { MultiLineString } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'MtMapMultiLineString',

  mixins: [mapMixins, optionsMixins, geometryMixins],

  props: {
    coordinates: {
      type: Array,
      required: true,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!Array.isArray(this.coordinates) || this.coordinates.length === 0)
        throw new Error('multi-line-string coordinates can not be empty')

      this.geometry = new MultiLineString(
        this.coordinates,
        omit(mergeProps(this), ['coordinates'])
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
