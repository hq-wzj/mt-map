<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <hq-map-tile-layer
        id="tile"
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <hq-map-vector-layer id="v">
        <hq-map-multi-point :coordinates="coordinates"></hq-map-multi-point>
      </hq-map-vector-layer>
    </hq-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 16,
      center: [121.5080881906138, 31.241128104458117],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
      coordinates: [
        [121.5080881906138, 31.241128104458117],
        [121.50804527526954, 31.237238340103413],
        [121.5103728890997, 31.23888972560888],
      ],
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
