<template>
  <div class="map">
    <div class="map-box">
      <div class="map1">
        <hq-map
          :zoom="zoom"
          :center="center"
          :options="mapOptions"
          @moving="moving"
          @moveend="moving"
          @zooming="zooming"
          @zoomend="zooming"
          @pitch="pitch"
          @rotate="rotate"
        >
          <hq-map-tile-layer
            id="tile"
            base
            url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
            :subdomains="['a', 'b', 'c', 'd']"
          ></hq-map-tile-layer>

          <hq-map-zoom
            position="top-left"
            zoomLevel
            slider
          ></hq-map-zoom>
        </hq-map>
      </div>

      <div class="map2">
        <hq-map
          :zoom="zoom"
          :center="center"
          :options="{
            ...mapOptions,
            draggable: false, // disable draggble
            scrollWheelZoom: false, // disable scroll wheel zoom
            dblClickZoom: false, // disable doubleclick
          }"
          @ready="map2Ready"
        >
          <hq-map-tile-layer
            id="tile"
            base
            url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
            :subdomains="['a', 'b', 'c', 'd']"
          ></hq-map-tile-layer>
        </hq-map>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 2,
      center: [107.3359114094676, 35.0459837016688],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
    }
  },
  methods: {
    map2Ready(map2) {
      this.map2 = map2
    },
    moving(e) {
      this.map2.setCenter(e.target.getCenter())
    },
    zooming(e) {
      this.map2.setCenterAndZoom(e.target.getCenter(), e.target.getZoom())
    },
    pitch(e) {
      this.map2.setPitch(e.target.getPitch())
    },
    rotate(e) {
      this.map2.setBearing(e.target.getBearing())
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
.map-box {
  display: flex;
  width: 100%;
  height: 100%;

  .map1,
  .map2 {
    flex-grow: 1;
    border: 1px solid #34495e;
  }
}
</style>
