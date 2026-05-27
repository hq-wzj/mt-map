<template>
  <div></div>
</template>

<script>
import { RoutePlayer } from '../../maptalks/plugin/routeplayer'

import mapMixins from '../../mixins/map'
import optionsMixins from '../../mixins/options'
import { bindEvent, mergeProps, omit, watchProps } from '../../utils'

export default {
  name: 'HqMapRoutePlayer',

  mixins: [mapMixins, optionsMixins],

  props: {
    /*
      routes =
        {
          path: [
            //[x, y, z, time, payload]
            [121.475031060928, 31.2611187865471, 0, 301000, { info: 'test1' }],
            [121.47940842604, 31.263466566376, 0, 541000, { info: 'test2' }],
            [121.481768769973, 31.2649338991092, 0, 781000, { info: 'test3' }],
          ],
          multiPath: [
            {
              path: [
                [121.518976373426, 31.2600916145062],
                [121.520950479261, 31.2580739225948],
              ],
              symbolName: 'danger',
            },
            {
              path: [
                [121.483184976333, 31.2568632867449],
                [121.480695886367, 31.2551390210024],
              ],
              symbolName: 'warning',
            },
          ],
          markerSymbol: null,
          lineSymbol: null,
          trailLineSymbol: null,
        },
    */
    routes: {
      type: [Array, Object],
      required: true,
      custom: true,
    },

    unitTime: {
      type: Number,
      default: 1,
    },

    showRoutes: {
      type: Boolean,
      default: true,
      custom: true,
    },

    showTrail: {
      type: Boolean,
      default: true,
      custom: true,
    },

    showMarker: {
      type: Boolean,
      default: true,
    },

    maxTrailLine: {
      type: Number,
      default: 0,
    },

    lineSymbol: {
      type: Object,
      default: () => ({
        lineColor: '#67C23A',
        lineWidth: 3,
      }),
    },

    markerSymbol: {
      type: Object,
      default: () => null,
    },

    trailLineSymbol: {
      type: Object,
      default: () => ({
        lineColor: '#909399',
        lineWidth: 4,
        lineJoin: 'round', //miter, round, bevel
        lineCap: 'round', //butt, round, square
        lineDasharray: null, //dasharray, e.g. [10, 5, 5]
        lineOpacity: 1,
      }),
    },

    multiLineSymbols: {
      type: Object,
      default: () => ({
        danger: {
          lineColor: '#F56C6C',
          lineWidth: 4,
        },
        warning: {
          lineColor: '#E6A23C',
          lineWidth: 4,
        },
      }),
    },

    showMultiLine: {
      type: Boolean,
      default: true,
      custom: true,
    },

    autoRotateMarker: {
      type: Boolean,
      default: false,
    },

    playDuration: {
      type: Number,
      default: 30,
      custom: true,
    },
  },

  watch: {},

  mounted() {
    this._create()
  },

  destroyed() {
    if (this._routePlayer) {
      this._routePlayer.remove()
      this._routePlayer = null
    }
  },

  methods: {
    _create() {
      if (!this.routes) throw new Error('routes can not be null')

      let routes = this.routes

      if (this.playDuration > 0) {
        if (!Array.isArray(routes)) {
          routes = [routes]
        }

        routes.forEach((route) => {
          let len = 0
          let pathLength = route.path.reduce((returnVal, curr, index) => {
            if (index > 0) {
              len = this.map.computeLength(
                route.path[index - 1],
                route.path[index]
              )
              returnVal = returnVal + len
            }
            return returnVal
          }, 0)

          let speed = pathLength / this.mergeOptions.playDuration

          let time = 0
          route.path = route.path.map((p, index) => {
            if (index > 0) {
              len = this.map.computeLength(
                route.path[index - 1],
                route.path[index]
              )
              time = time + (len / speed) * 1000
            }
            p[3] = time
            return p
          })
        })
      }

      this._routePlayer = new RoutePlayer(
        routes,
        this.map,
        omit(mergeProps(this), ['routes'])
      )

      bindEvent(this._routePlayer, this, [])
      watchProps(this, this._routePlayer, ['routes'])

      this._routePlayer._step({ styles: { t: 0 }, triggerOriginal: 'init' })
    },

    play() {
      this._routePlayer.play()
      return this
    },

    pause() {
      this._routePlayer.pause()
      return this
    },

    finish() {
      this._routePlayer.finish()
      return this
    },

    cancel() {
      this._routePlayer.cancel()
      return this
    },

    speed(x) {
      this._routePlayer.setUnitTime(this.mergeOptions.unitTime * x)
      return this
    },

    setTime(t) {
      this._routePlayer.setTime(t)
      return this
    },

    setProgress(progress) {
      this._routePlayer.setProgress(progress)
      return this
    },

    getProgress() {
      return this._routePlayer.getProgress()
    },

    getCurrentProperties(index) {
      return this._routePlayer.getCurrentProperties(index)
    },

    getCurrentCoordinates(index) {
      return this._routePlayer.getCurrentCoordinates(index)
    },

    setRoutes() {
      if (this._routePlayer) {
        this._routePlayer.remove()
        this._create()
      }
      return this
    },

    setShowRoutes(val) {
      if (val) {
        this._routePlayer.showRoute()
      } else {
        this._routePlayer.hideRoute()
      }
      return this
    },

    setShowTrail(val) {
      if (val) {
        this._routePlayer.showTrail()
      } else {
        this._routePlayer.hideTrail()
      }
      return this
    },

    setShowMultiLine(val) {
      if (val) {
        this._routePlayer.showMultiLine()
      } else {
        this._routePlayer.hideMultiLine()
      }
      return this
    },

    getMarker(index) {
      return this._routePlayer.getMarker(index)
    },

    getCurrentTime() {
      return this._routePlayer.getCurrentTime()
    },

    getPlayer() {
      return this._routePlayer
    },
  },
}
</script>
