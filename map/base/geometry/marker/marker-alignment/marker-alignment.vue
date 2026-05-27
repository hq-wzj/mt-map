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
          :coordinates="[-0.113049 + 0.01, 51.49856]"
          :symbol="{
            textName: 'm4',
            textSize: 14,
            markerFile: require('./m4.png'),
            markerHorizontalAlignment: 'middle', // left, middle(default), right
            markerVerticalAlignment: 'middle', // top, middle, bottom(default)
          }"
        ></mt-map-marker>

        <mt-map-marker
          :coordinates="[-0.113049 - 0.01, 51.49856]"
          :symbol="{
            textName: 'm5',
            textSize: 14,
            markerFile: require('./m5.png'),
            markerHorizontalAlignment: 'middle', // left, middle(default), right
            markerVerticalAlignment: 'middle', // top, middle, bottom(default)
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
      zoom: 13,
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
