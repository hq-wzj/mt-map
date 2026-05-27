<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @ready="mapReady"
    >
      <hq-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <hq-map-vector-layer id="v">
        <hq-map-marker :coordinates="center"></hq-map-marker>
      </hq-map-vector-layer>

      <hq-map-toolbar
        position="top-right"
        :items="[
          {
            item: 'save',
            click: save,
          },
        ]"
      ></hq-map-toolbar>
    </hq-map>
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
    }
  },

  methods: {
    mapReady(map) {
      this.map = map
    },
    save() {
      var data = this.map.toDataURL({
        mimeType: 'image/jpeg', // or 'image/png'
        save: true, // to pop a save dialog
        fileName: 'map', // file name
      })
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
  position: relative;
}
.status {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 140px;
  overflow: hidden;
  background-color: rgba(13, 13, 13, 0.5);
  padding: 10px;
  font: 13px bold sans-serif;
  color: #fff;
  box-sizing: border-box;
}
</style>
