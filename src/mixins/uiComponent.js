import { Coordinate } from 'maptalks'

export default {
  props: {
    visible: {
      type: Boolean,
      default: true,
      custom: true,
    },
    coordinates: {
      type: [Array, Object],
      default: null,
      custom: true,
    },
    eventsPropagation: {
      type: Boolean,
      default: false,
    },
    eventsToStop: {
      type: String,
      default: null,
    },
    dx: {
      type: Number,
      default: 0,
    },
    dy: {
      type: Number,
      default: 0,
    },
    autoPan: {
      type: Boolean,
      default: false,
    },
    autoPanDuration: {
      type: Number,
      default: 600,
    },
    single: {
      type: Boolean,
      default: true,
    },
    animation: {
      type: String,
      default: null,
    },
    animationDuration: {
      type: Number,
      default: 300,
    },
    animationOnHide: {
      type: Boolean,
      default: false,
    },
    pitchWithMap: {
      type: Boolean,
      default: false,
    },
    rotateWithMap: {
      type: Boolean,
      default: false,
    },
    collision: {
      type: Boolean,
      default: false,
    },
    collisionBufferSize: {
      type: Number,
      default: 2,
    },
    collisionWeight: {
      type: Number,
      default: 0,
    },
    collisionFadeIn: {
      type: Boolean,
      default: false,
    },
  },

  beforeCreate() {
    this.uiComponent = null
    this._uiComponentOmitEvents = ['update:visible']
  },

  destroyed() {
    if (this.uiComponent) {
      this.uiComponent.remove()
      this.uiComponent = null
    }
  },

  methods: {
    setCoordinates(val) {
      if (!this.$parent.geometry && this.map && this.uiComponent) {
        if (val && this.uiComponent.isVisible()) {
          this.show(val)
        }
      }
    },

    setVisible(val, coordinates) {
      if (!this.uiComponent) return

      coordinates = coordinates || this.mergeOptions.coordinates

      if (val) {
        this._toggleEl(true)

        if (coordinates) {
          this.uiComponent.show(new Coordinate(coordinates))
        } else {
          this.uiComponent.show()
        }

        this.$emit('visible', true)
      } else {
        this._toggleEl(false)

        this.uiComponent.hide()

        this.$emit('visible', false)
      }
    },

    show(coordinates) {
      this.setVisible(true, coordinates)
    },

    hide() {
      this.setVisible(false)
    },

    _handleVisibleEvent() {
      this.uiComponent.on('showstart', this._handleShowStartEvent)
      this.uiComponent.on('showend', this._handleShowEndEvent)
      this.uiComponent.on('hide', this._handleHideEvent)

      this.$once('hook:beforeDestroy', () => {
        this.uiComponent.off('showstart', this._handleShowStartEvent)
        this.uiComponent.off('showend', this._handleShowEndEvent)
        this.uiComponent.off('hide', this._handleHideEvent)
      })
    },

    _handleShowStartEvent() {
      this._toggleEl(true)
    },

    _handleShowEndEvent() {
      this.$emit('update:visible', true)
    },

    _handleHideEvent() {
      this._toggleEl(false)
      this.$emit('update:visible', false)
    },

    _toggleEl(display) {
      if (!this.$el) return
      this.$el.style = display ? 'display: block' : 'display: none'
    },

    _setSlotToContent() {
      if (this.$slots.default) {
        this.uiComponent.setContent(this.$el)
      }
    },

    _addTo() {
      if (this.$parent.geometry) {
        this.uiComponent.addTo(this.$parent.geometry)
      } else if (this.map) {
        this.uiComponent.addTo(this.map)
      }
    },
  },
}
