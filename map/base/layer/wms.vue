<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @click="handleMapClick"
    >
      <mt-map-wms-layer
        base
        id="wms"
        urlTemplate="https://ows.terrestris.de/osm/service"
        :options="layerOptions"
      ></mt-map-wms-layer>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 3,
      center: [107.3359114094676, 35.0459837016688],
      mapOptions: {},
      layerOptions: {
        spatialReference: {
          projection: 'EPSG:4326',
        },
        tileSystem: [1, -1, -180, 90],
        crs: 'EPSG:4326',
        layers: 'OSM-WMS',
        styles: '',
        version: '1.3.0',
        format: 'image/png',
        transparent: true,
        uppercase: true,
      },
    }
  },
  methods: {
    handleMapClick(event) {
      console.log(event)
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
