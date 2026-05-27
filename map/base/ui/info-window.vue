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

      <!-- <hq-map-info-window
        title="map's info window"
        content="map's info window"
        :single="false"
        :coordinates="[150.3359114094676, 60.0459837016688]"
      ></hq-map-info-window> -->

      <hq-map-vector-layer id="v">
        <hq-map-marker :coordinates="[107.3359114094676, 35.0459837016688]">
          <hq-map-info-window
            title="marker's info window"
            @show="onShow"
          >
            <div>marker's info window</div>
          </hq-map-info-window>
        </hq-map-marker>
      </hq-map-vector-layer>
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
    onShow() {
      console.log('show', 111111)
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
