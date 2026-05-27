<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      ref="mtMap"
    >
      <mt-map-tile-layer
        id="tile"
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-route-player
        v-if="routes"
        ref="player"
        :routes="routes"
        :showTrail="showTrail"
        :showMultiLine="showMultiLine"
        :options="routePlayerOptions"
        @playstart="onPlayStart"
        @playing="onPlaying"
        @playcancel="onPlayCancel"
        @playpause="onPlayPause"
        @playfinish="onPlayFinish"
      ></mt-map-route-player>

      <mt-map-info-window
        v-if="currentCoordinate"
        title="info"
        :single="true"
        :coordinates="currentCoordinate"
        :autoOpenOn="null"
        :autoPan="false"
      >
        <div>{{ currentItem.info }}</div>
        <div>{{ currentSpeed }}x</div>
      </mt-map-info-window>

      <mt-map-toolbar
        :items="toolbarItems"
        position="top-right"
        vertical
      ></mt-map-toolbar>

      <mt-map-panel
        position="top-left"
        :draggable="false"
        custom
      >
        <div class="custom-panel">
          <div>
            <input
              type="checkbox"
              id="checkbox1"
              v-model="showTrail"
            />
            <label for="checkbox1">{{
              showTrail ? 'Hide Trail' : 'Show Trail'
            }}</label>
          </div>

          <div>
            <input
              type="checkbox"
              id="checkbox2"
              v-model="showMultiLine"
            />
            <label for="checkbox2">{{
              showMultiLine ? 'Hide MultiLine' : 'Show MultiLine'
            }}</label>
          </div>

          <div>
            <el-slider
              v-model="progress"
              @input="onProgress"
            ></el-slider>
          </div>
        </div>
      </mt-map-panel>
    </mt-map>
  </div>
</template>

<script>
export default {
  name: 'RoutePlayer',

  data() {
    return {
      center: [121.505, 31.2611],
      zoom: 14,
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },

      routePlayerOptions: {
        autoRotateMarker: true,
        playDuration: 10,
        lineSymbol: {
          lineColor: '#67C23A',
          lineWidth: 3,
        },
        trailLineSymbol: {
          lineColor: '#909399',
          lineWidth: 4,
          lineJoin: 'round', //miter, round, bevel
          lineCap: 'round', //butt, round, square
          lineDasharray: null, //dasharray, e.g. [10, 5, 5]
          lineOpacity: 1,
        },
        markerSymbol: {
          markerFile: require(`./car.png`),
          markerPlacement: 'vertex-last', //vertex, line ,point, vertex-first, vertex-last, center
          markerVerticalAlignment: 'middle',
          markerWidth: 75,
          markerHeight: 50,
        },
        multiLineSymbols: {
          danger: {
            lineColor: '#F56C6C',
            lineWidth: 4,
          },
          warning: {
            lineColor: '#E6A23C',
            lineWidth: 4,
          },
        },
      },

      toolbarItems: [
        {
          item: 'play',
          click: this.play,
        },
        {
          item: 'pause',
          click: this.pause,
        },
        {
          item: 'finish',
          click: this.finish,
        },
        {
          item: 'cancel',
          click: this.cancel,
        },
        {
          item: '0.5x',
          value: 0.5,
          click: this.speed,
        },
        {
          item: '1x',
          value: 1,
          click: this.speed,
        },
        {
          item: '2x',
          value: 2,
          click: this.speed,
        },
        {
          item: '4x',
          value: 4,
          click: this.speed,
        },
      ],

      routes: null,
      showTrail: true,
      showMultiLine: true,
      progress: 0,

      currentItem: null,
      currentCoordinate: null,

      currentSpeed: 1,
    }
  },

  mounted() {
    this.load()
  },

  methods: {
    async load() {
      let route = await import('./route.js')
      // let route = await import('./route1.js')
      // let route = await import('./route2.js')
      this.routes = route.default
    },

    play() {
      this.$refs.player.play()
    },

    pause() {
      this.$refs.player.pause()
    },

    finish() {
      this.$refs.player.finish()
    },

    cancel() {
      this.$refs.player.cancel()
    },

    speed(e) {
      this.currentSpeed = e.target.value
      this.$refs.player.speed(e.target.value)
    },

    onPlaying(e) {
      // console.log('onPlaying', e)

      // this.$refs.player.getMarker(0).updateSymbol({
      //   markerRotation: 180,
      // })

      this.currentItem = this.$refs.player.getCurrentProperties(0)
      this.currentCoordinate = this.$refs.player.getCurrentCoordinates(0)

      this.progress = e.progress * 100
    },

    onPlayStart() {
      console.log('onPlayStart')
    },

    onPlayPause() {
      console.log('onPlayPause')
    },

    onPlayCancel(e) {
      console.log('onPlayCancel', e)

      this.currentItem = null
      this.currentCoordinate = null
      this.progress = 0
    },

    onPlayFinish(e) {
      console.log('onPlayFinish', e)
    },

    onProgress(v) {
      // console.log('onProgress', v, v / 100)

      this.$refs.player && this.$refs.player.setProgress(v / 100)
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}

.custom-panel {
  background: #fff;
  padding: 10px;
  font-size: 14px;
}
</style>
