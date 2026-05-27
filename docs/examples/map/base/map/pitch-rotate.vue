<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @ready="mapReady"
    >
      <mt-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-vector-layer id="v">
        <mt-map-marker
          :coordinates="[center[0] - 0.008, center[1] - 0.008]"
        ></mt-map-marker>
        <mt-map-marker
          :coordinates="[center[0] + 0.008, center[1] - 0.008]"
        ></mt-map-marker>
        <mt-map-marker
          :coordinates="[center[0] - 0.008, center[1] + 0.008]"
        ></mt-map-marker>
        <mt-map-marker
          :coordinates="[center[0] + 0.008, center[1] + 0.008]"
        ></mt-map-marker>
      </mt-map-vector-layer>

      <mt-map-toolbar
        :items="items"
        position="top-right"
      ></mt-map-toolbar>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [-0.113049, 51.498568],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
      items: [
        {
          item: 'pause',
          click: this.pause,
        },
        {
          item: 'start',
          click: this.start,
        },
        {
          item: 'reset',
          click: this.reset,
        },
      ],
    }
  },

  created() {
    this.pitch = 0
    this.d = 'up'
    this.bearing = 0
  },

  methods: {
    mapReady(map) {
      this.map = map
      this.start()
    },

    pause() {
      this.paused = true
    },

    start() {
      this.paused = false
      this.changeView()
    },

    reset() {
      requestAnimationFrame(() => {
        this.paused = true
        this.pitch = 0
        this.bearing = 0
        this.map.setPitch(0)
        this.map.setBearing(0)
      })
    },

    changeView() {
      if (this.pitch > 50) {
        this.d = 'down'
      } else if (this.pitch < 0) {
        this.d = 'up'
      }
      if (this.d === 'down') {
        this.pitch--
      } else {
        this.pitch++
      }
      this.map.setPitch(this.pitch)
      this.map.setBearing(this.bearing++)
      if (!this.paused) {
        requestAnimationFrame(this.changeView)
      }
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
</style>
