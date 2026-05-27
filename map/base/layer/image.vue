<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @click="handleMapClick"
    >
      <mt-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></mt-map-tile-layer>

      <mt-map-image-layer
        id="images"
        :images="images"
      ></mt-map-image-layer>
    </mt-map>
  </div>
</template>

<script>
const config = require('../../../../.vuepress/config')
export default {
  data() {
    return {
      zoom: 2,
      center: [107.3359114094676, 35.0459837016688],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
      images: [
        {
          url: `${config.base}logo.png`,
          extent: [
            102.32467936403532, 26.79021529831593, 124.10953321443151,
            35.214634610145566,
          ],
          opacity: 1,
        },
      ],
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
