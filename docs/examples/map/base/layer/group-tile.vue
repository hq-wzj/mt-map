<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <mt-map-group-tile-layer
        id="base"
        base
      >
        <mt-map-group-tile-layer id="light">
          <mt-map-tile-layer
            id="light_nolabels"
            url-template="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png"
            :subdomains="['a', 'b', 'c', 'd']"
          ></mt-map-tile-layer>

          <mt-map-tile-layer
            id="light_only_labels"
            url-template="https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}.png"
            :subdomains="['a', 'b', 'c', 'd']"
          ></mt-map-tile-layer>
        </mt-map-group-tile-layer>

        <mt-map-group-tile-layer
          id="dark"
          :visible="false"
        >
          <mt-map-tile-layer
            id="dark_nolabels"
            url-template="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png"
            :subdomains="['a', 'b', 'c', 'd']"
          ></mt-map-tile-layer>

          <mt-map-tile-layer
            id="dark_only_labels"
            url-template="https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}.png"
            :subdomains="['a', 'b', 'c', 'd']"
          ></mt-map-tile-layer>
        </mt-map-group-tile-layer>

        <mt-map-tile-layer
          id="light_all"
          url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
          :subdomains="['a', 'b', 'c', 'd']"
          :visible="false"
        ></mt-map-tile-layer>

        <mt-map-tile-layer
          id="dark_all"
          url-template="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"
          :subdomains="['a', 'b', 'c', 'd']"
          :visible="false"
        ></mt-map-tile-layer>
      </mt-map-group-tile-layer>

      <mt-map-layer-switcher></mt-map-layer-switcher>
    </mt-map>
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
  methods: {},
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
</style>
