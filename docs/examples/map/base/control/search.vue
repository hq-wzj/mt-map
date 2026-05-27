<template>
  <div class="map">
    <mt-map
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
    >
      <mt-map-tile-layer
        id="tile"
        base
        url-template="https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}"
        :subdomains="[1, 2, 3, 4]"
      ></mt-map-tile-layer>

      <mt-map-search
        :fetch-suggestions="querySearchAsync"
        :options="{
          position: 'top-left',
          valueKey: 'name', // suggestion 插槽未提供时，默认获取此属性的值显示suggestion或infowindow的内容
          placeholder: '搜地点',
          clearable: true,
          size: 'small',
          marker: true,
          markerOptions: {},
          autoCenter: true,
          autoCenterOptions: { duration: 600 },
          autoCenterView: { zoom: 16 },
        }"
      >
        <template #suggestion="{ item }">
          <span :title="item.name + ' ' + item.district">
            <span class="suggestion-name">{{ item.name }}</span>
            <span class="suggestion-addr">{{ item.district }}</span>
          </span>
        </template>
        <template #infoWindow="{ item }">
          <span :title="item.name + ' ' + item.district">{{
            item.name + ' ' + item.district
          }}</span>
        </template>
      </mt-map-search>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 4,
      center: [107.3359114094676, 35.0459837016688],
      mapOptions: {
        minZoom: 4,
        maxZoom: 18,
      },
    }
  },
  methods: {
    querySearchAsync(queryString, cb) {
      if (!queryString) {
        cb([])
        return
      }

      if (this.lastQueryString === queryString) {
        cb(this.lastResults || [])
        return
      }

      fetch(
        `https://restapi.amap.com/v3/assistant/inputtips?keywords=${decodeURIComponent(
          queryString
        )}&datatype=poi&key=1d2d4076c55d2f2c923eda3153627d38`
      )
        .then((response) => response.json())
        .then((resp) => {
          let results = resp.tips || []

          results = results.filter((item) => item.location.length)

          this.lastResults = results
          this.lastQueryString = queryString

          cb(results)
        })
    },
  },
}
</script>

<style lang="less" scoped>
.map {
  width: 100%;
  height: 500px;
}
.suggestion-name {
  font-size: 13px;
  color: #404040;
}
.suggestion-addr {
  margin-left: 10px;
  margin-right: 5px;
  color: #999;
  font-size: 12px;
}
.suggestion-strong {
  color: #0082e5;
}
</style>
