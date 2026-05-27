export default {
  props: {
    visible: {
      type: Boolean,
      default: true,
      custom: true,
    },
  },

  data() {
    return {}
  },

  destroyed() {
    if (this._control) {
      this._control.remove()
      this._control = null
    }
  },

  methods: {
    setVisible(val) {
      if (val) {
        this._control.show()
      } else {
        this._control.hide()
      }
    },

    getMap() {
      return this._control.getMap()
    },

    getControl() {
      return this._control
    },
  },
}
