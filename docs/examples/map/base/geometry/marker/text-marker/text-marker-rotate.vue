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

      <mt-map-vector-layer id="v">
        <mt-map-marker
          :coordinates="[-0.113049, 51.49856]"
          :options="{
            properties: {
              name: 'Text\nsub text',
            },
            symbol: {
              textFaceName: 'sans-serif',
              textName: '{name}',
              textSize: 40,
              textFill: '#34495e',
              textHaloFill: '#fff',
              textHaloRadius: 5,

              textRotation: 60, //text rotation in degree, clock-wise
            },
          }"
        ></mt-map-marker>
      </mt-map-vector-layer>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [-0.113049, 51.49856],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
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
}
</style>
