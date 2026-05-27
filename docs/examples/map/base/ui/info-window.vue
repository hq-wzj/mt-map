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

      <!-- <mt-map-info-window
        title="map's info window"
        content="map's info window"
        :single="false"
        :coordinates="[150.3359114094676, 60.0459837016688]"
      ></mt-map-info-window> -->

      <mt-map-vector-layer id="v">
        <mt-map-marker :coordinates="[107.3359114094676, 35.0459837016688]">
          <mt-map-info-window
            title="marker's info window"
            @show="onShow"
          >
            <div>marker's info window</div>
          </mt-map-info-window>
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
