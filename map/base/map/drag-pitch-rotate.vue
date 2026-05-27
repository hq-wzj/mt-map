<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <mt-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <div class="pane">
        Drag with Ctrl + left mouse or right mouse to tilt and rotate map
      </div>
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
        //allow map to drag pitching, true by default
        dragPitch: true,
        //allow map to drag rotating, true by default
        dragRotate: true,
        //enable map to drag pitching and rotating at the same time, false by default
        dragRotatePitch: true,
      },
    }
  },

  methods: {},
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
  position: relative;
}
.pane {
  padding: 0 15px;
  background: #34495e;
  line-height: 28px;
  color: #fff;
  z-index: 10;
  position: absolute;
  top: 20px;
  right: 20px;
}
</style>
