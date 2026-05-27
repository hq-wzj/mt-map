<template>
  <div></div>
</template>

<script>
import { control as mapC } from 'maptalks'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import controlMixins from '../../mixins/control'
import { bindEvent, mergeProps, watchProps } from '../../utils'

export default {
  name: 'HqMapAttribution',

  mixins: [mapMixins, optionsMixins, controlMixins],

  props: {
    content: {
      type: String,
      default: '',
      custom: true,
    },
    position: {
      type: [String, Object],
      default: 'bottom-left',
    },
  },

  mounted() {
    this._create()
  },

  methods: {
    _create() {
      this._control = new mapC.Attribution(mergeProps(this))

      bindEvent(this._control, this, [])
      watchProps(this, this._control, [])

      this._control.addTo(this.map)

      this.setVisible(this.visible)
    },

    setContent(val) {
      if (!this._control) return
      this._control.options.content = val
      this._control.update()
    },
  },
}
</script>
