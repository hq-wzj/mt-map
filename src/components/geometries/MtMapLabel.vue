<template>
  <div v-if="ready">
    <slot></slot>
  </div>
</template>

<script>
import { Label } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import geometryMixins from '../../mixins/geometry'
import { bindEvent, mergeProps, watchProps, omit } from '../../utils'

export default {
  name: 'MtMapLabel',

  mixins: [mapMixins, optionsMixins, geometryMixins],

  props: {
    coordinates: {
      type: [Array, Object],
      required: true,
    },
    content: {
      type: String,
      default: null,
    },
    boxStyle: {
      type: Object,
      default: null,
    },
    textSymbol: {
      type: Object,
      default: null,
    },
    hitTestForEvent: {
      type: Boolean,
      default: false,
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      if (!this.coordinates)
        throw new Error('label coordinates can not be empty')
      if (!this.content) throw new Error('label content can not be empty')

      if (this.id && this.layer.getGeometryById(this.id)) {
        this.geometry = this.layer.getGeometryById(this.id)
        return
      }

      this.geometry = new Label(
        this.content,
        this.coordinates,
        omit(mergeProps(this), ['content', 'coordinates'])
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
