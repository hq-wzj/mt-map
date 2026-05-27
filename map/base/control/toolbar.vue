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

      <mt-map-toolbar :items="items"></mt-map-toolbar>

      <mt-map-toolbar
        :items="items"
        position="top-right"
        vertical
      ></mt-map-toolbar>

      <mt-map-toolbar
        :items="items"
        :position="{ top: 120, left: 20 }"
        vertical
        reverseMenu
      ></mt-map-toolbar>

      <mt-map-toolbar
        :items="items"
        position="bottom-left"
        reverseMenu
      ></mt-map-toolbar>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 6,
      center: [107.3359114094676, 35.0459837016688],
      mapOptions: {
        minZoom: 2,
        maxZoom: 18,
      },
      items: [
        {
          item: 'menu',
          click: function () {},
          children: [
            {
              item: 'child 1',
              click: function () {},
            },
            {
              item: 'child 2',
              click: function () {},
            },
          ],
        },
        {
          item: 'item 2',
          click: function () {},
        },
        {
          item: 'item 3',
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
