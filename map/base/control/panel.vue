<template>
  <div class="map">
    <hq-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @click="handleMapClick"
    >
      <hq-map-tile-layer
        id="tile"
        base
        url-template="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        :subdomains="['a', 'b', 'c', 'd']"
      ></hq-map-tile-layer>

      <hq-map-panel content="拖动一下试试"></hq-map-panel>

      <hq-map-panel
        position="top-left"
        custom
      >
        <div class="custom-element">自定义内容</div>
      </hq-map-panel>
    </hq-map>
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

.custom-element {
  font-size: 16px;
  border: 1px solid #eee;
  background: #fff;
  padding: 5px 10px;
  width: 200px;
}
</style>
