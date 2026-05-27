export default {
  props: {
    enable: {
      type: Boolean,
      default: true,
      custom: true,
    },
  },

  computed: {
    toolSet() {
      return this.mapProvide && this.mapProvide.toolSet
    },
  },

  beforeCreate() {
    this.tool = null
    this._omitEvent = ['update:enable']
  },

  destroyed() {
    if (this.tool) {
      this.toolSet.has(this.tool) && this.toolSet.delete(this.tool)
      this.tool.remove()
      this.tool = null
    }
  },

  methods: {
    setEnable(val) {
      if (!this.tool) return
      this.disableAllTool()
      if (val) {
        this.tool.enable()
      } else {
        this.tool.disable()
      }
    },

    _bindToolEvent() {
      this.tool.on('enable', this._bindToolEnableEvent)
      this.tool.on('disable', this._bindToolDisableEvent)

      this.$once('hook:beforeDestroy', () => {
        this.tool.off('enable', this._bindToolEnableEvent)
        this.tool.off('disable', this._bindToolDisableEvent)
      })
    },

    _bindToolEnableEvent() {
      this.$emit('update:enable', true)
    },

    _bindToolDisableEvent() {
      this.$emit('update:enable', false)
    },

    _addToolToMap(tool) {
      if (this.toolSet) {
        this.toolSet.add(tool)
      }
    },

    getTool() {
      return this.tool
    },

    getMap() {
      return this.map
    },

    clear() {
      return this.tool.clear()
    },

    disableAllTool() {
      Array.from(this.toolSet).forEach((tool) => tool.disable())
    },
  },
}
