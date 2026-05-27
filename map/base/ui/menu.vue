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

      <mt-map-menu :items="items"></mt-map-menu>

      <mt-map-vector-layer id="v">
        <mt-map-marker :coordinates="[107.3359114094676, 35.0459837016688]">
          <mt-map-info-window title="提示">点右键试试</mt-map-info-window>
          <mt-map-menu :items="items1"></mt-map-menu>
        </mt-map-marker>
      </mt-map-vector-layer>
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
      items: [
        {
          item: 'item1',
          click: function () {},
        },
        {
          item: 'item2',
          click: function () {},
        },
      ],
      items1: [
        {
          item: 'marker item1',
          click: function () {},
        },
        {
          item: 'marker item2',
          click: function () {},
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
