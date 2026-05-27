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
          :symbol="[
            {
              markerType: 'ellipse',
              markerFill: '#fff',
              markerFillOpacity: 1,
              markerWidth: 20,
              markerHeight: 20,
              markerLineWidth: 0,
            },
            {
              markerType: 'ellipse',
              markerFill: '#1bc8ff',
              markerFillOpacity: 0.9,
              markerWidth: 55,
              markerHeight: 55,
              markerLineWidth: 0,
            },
            {
              markerType: 'ellipse',
              markerFill: '#0096cd',
              markerFillOpacity: 0.8,
              markerWidth: 91,
              markerHeight: 91,
              markerLineWidth: 0,
            },
            {
              markerType: 'ellipse',
              markerFill: '#0096cd',
              markerFillOpacity: 0.3,
              markerWidth: 130,
              markerHeight: 130,
              markerLineWidth: 0,
            },
            {
              markerType: 'ellipse',
              markerFill: '#0096cd',
              markerFillOpacity: 0.2,
              markerWidth: 172,
              markerHeight: 172,
              markerLineWidth: 0,
            },
          ]"
        ></hq-map-marker>
      </hq-map-vector-layer>
    </hq-map>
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
