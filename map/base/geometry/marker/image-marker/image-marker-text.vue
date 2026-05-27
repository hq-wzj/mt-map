<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <hq-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <hq-map-vector-layer id="v">
        <hq-map-marker
          :coordinates="[-0.113049, 51.49856]"
          :options="{
            properties: {
              name: 'Text\nsub text',
            },
            symbol: [
              {
                markerFile: require('./3.png'),
                markerWidth: 28,
                markerHeight: 40,
              },
              {
                textFaceName: 'sans-serif',
                textName: '{name}',
                textSize: 14,
                textDy: 24,
              },
            ],
          }"
        ></hq-map-marker>
      </hq-map-vector-layer>
    </hq-map>
  </div>
</template>

<script>
export default {
  name: 'VectorMarker',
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
