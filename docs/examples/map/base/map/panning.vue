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
          v-if="coordinate"
          :coordinates="coordinate"
          :options="{
            symbol: {
              markerType: 'cross',
              markerLineColor: '#f00',
              markerLineWidth: 4,
              markerWidth: 20,
              markerHeight: 20,
            },
          }"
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
          item: '↑',
          click: this.up,
        },
        {
          item: '↓',
          click: this.down,
        },
        {
          item: '←',
          click: this.left,
        },
        {
          item: '→',
          click: this.right,
        },
        {
          item: 'pan to',
          click: this.toCoordinate,
        },
      ],
      coordinate: null,
    }
  },

  methods: {
    mapReady(map) {
      this.map = map
    },

    up() {
      this.map.panBy([0, -200])
    },

    down() {
      this.map.panBy([0, 200])
    },

    left() {
      this.map.panBy([-200, 0])
    },

    right() {
      this.map.panBy([200, 0])
    },

    toCoordinate() {
      this.coordinate = this.map.getCenter().add(0.008, 0.008)
      this.map.panTo(this.coordinate)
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
