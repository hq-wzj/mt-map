<template>
  <div class="map">
    <mt-map
      ref="map"
      :zoom="zoom"
      :center="center"
      :options="mapOptions"
      @ready="mapReady"
      @click="onMapClick"
    >
      <mt-map-group-tile-layer
        id="Base TileLayer"
        base
      >
        <template v-for="item in maps">
          <mt-map-group-tile-layer
            v-if="item.children && item.children.length"
            :key="item.id"
            :id="item.id"
            :visible="item.visible"
          >
            <mt-map-tile-layer
              v-for="citem in item.children"
              :key="citem.id"
              :id="citem.id"
              :urlTemplate="citem.urlTemplate"
              :subdomains="citem.subdomains"
              :spatialReference="
                citem.spatialReference ? citem.spatialReference : null
              "
              :offset="(...args) => offset(item.offset, ...args)"
              :tileSystem="citem.tileSystem ? citem.tileSystem : null"
            ></mt-map-tile-layer>
          </mt-map-group-tile-layer>

          <mt-map-tile-layer
            v-else
            :key="item.id"
            :id="item.id"
            :urlTemplate="item.urlTemplate"
            :subdomains="item.subdomains"
            :spatialReference="
              item.spatialReference ? item.spatialReference : null
            "
            :offset="(...args) => offset(item.offset, ...args)"
            :tileSystem="item.tileSystem ? item.tileSystem : null"
            :visible="item.visible"
          ></mt-map-tile-layer>
        </template>
      </mt-map-group-tile-layer>

      <mt-map-layer-switcher></mt-map-layer-switcher>

      <mt-map-vector-layer id="v">
        <mt-map-marker
          :coordinates="markerPosition"
          :options="{
            visible: true,
            editable: true,
            cursor: 'pointer',
            draggable: false,
            dragShadow: false, // display a shadow during dragging
            drawOnAxis: null, // force dragging stick on a axis, can be: x, y
            symbol: {
              markerType: 'path',
              markerPath: [
                {
                  path: 'M8 23l0 0 0 0 0 0 0 0 0 0c-4,-5 -8,-10 -8,-14 0,-5 4,-9 8,-9l0 0 0 0c4,0 8,4 8,9 0,4 -4,9 -8,14z M3,9 a5,5 0,1,0,0,-0.9Z',
                  fill: '#DE3333',
                },
              ],
              markerPathWidth: 16,
              markerPathHeight: 23,
              markerWidth: 24,
              markerHeight: 34,
            },
          }"
        ></mt-map-marker>
      </mt-map-vector-layer>

      <mt-map-panel
        custom
        position="top-left"
      >
        <el-input v-model="markerPositionStr"></el-input>
      </mt-map-panel>
    </mt-map>
  </div>
</template>

<script>
export default {
  data() {
    return {
      zoom: 14,
      center: [116.397495, 39.907967],
      mapOptions: {
        minZoom: 4,
        maxZoom: 18,
      },

      markerPositionStr: '116.397495, 39.907967',

      maps: [
        {
          id: 'Yandex',
          visible: false,
          children: [
            {
              id: 'map',
              // spatialReference: {
              //   projection: 'EPSG:3857',
              // },
              // offset: { from: 'WGS84', to: 'GCJ-02' },
              urlTemplate:
                'https://core-renderer-tiles.maps.yandex.net/tiles?l=map&x={x}&y={y}&z={z}&scale=1&lang=zh_CN&projection=web_mercator',
              subdomains: [],
            },
          ],
        },

        {
          id: 'Yandex Satellite',
          visible: false,
          children: [
            {
              id: 'sat',
              // urlTemplate:
              //   'https://sat0{s}.maps.yandex.net/tiles?l=sat&x={x}&y={y}&z={z}&lang=zh_CN',
              urlTemplate:
                'https://core-sat.maps.yandex.net/tiles?l=sat&x={x}&y={y}&z={z}&scale=1&lang=zh_CN&projection=web_mercator',
              subdomains: [1, 2, 3, 4],
            },
            {
              id: 'skl',
              // urlTemplate:
              //   'https://sat0{s}.maps.yandex.net/tiles?l=sat&x={x}&y={y}&z={z}&lang=zh_CN',
              urlTemplate:
                'https://core-renderer-tiles.maps.yandex.net/tiles?l=skl&x={x}&y={y}&z={z}&scale=1&lang=zh_CN&projection=web_mercator',
              subdomains: [],
            },
          ],
        },

        {
          id: 'Carto',
          urlTemplate: '//{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
          subdomains: ['a', 'b', 'c', 'd'],
          visible: true,
        },
        {
          id: 'OSM',
          urlTemplate: '//{s}.tile.osm.org/{z}/{x}/{y}.png',
          subdomains: ['a', 'b', 'c'],
          visible: false,
        },
        {
          id: '高德',
          urlTemplate:
            '//webrd0{s}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8',
          // urlTemplate:
          //   '//wprd0{s}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=7',
          subdomains: [1, 2, 3, 4],
          visible: false,
        },
        {
          id: '高德 卫星图 + 路网 + 标记',
          visible: false,
          children: [
            {
              id: '卫星图',
              urlTemplate:
                'https://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
              subdomains: [1, 2, 3, 4],
            },
            {
              id: '路网',
              urlTemplate:
                'https://wprd0{s}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=8&ltype=11',
              subdomains: [1, 2, 3, 4],
            },
            {
              id: '标记',
              urlTemplate:
                'https://webst0{s}.is.autonavi.com/appmaptile?style=8&x={x}&y={y}&z={z}',
              subdomains: [1, 2, 3, 4],
            },
          ],
        },
        {
          id: '天地图 Normal',
          visible: false,
          children: [
            {
              id: 'tdtNormalMap',
              urlTemplate:
                '//t{s}.tianditu.gov.cn/DataServer?T=vec_w&X={x}&Y={y}&L={z}&tk=174705aebfe31b79b3587279e211cb9a',
              subdomains: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              id: 'tdtNormalAnnotion',
              urlTemplate:
                '//t{s}.tianditu.gov.cn/DataServer?T=cva_w&X={x}&Y={y}&L={z}&tk=174705aebfe31b79b3587279e211cb9a',
              subdomains: [0, 1, 2, 3, 4, 5, 6, 7],
            },
          ],
        },
        {
          id: '天地图 Satellite',
          visible: false,
          children: [
            {
              id: 'tdtSatelliteMap',
              urlTemplate:
                '//t{s}.tianditu.gov.cn/DataServer?T=img_w&X={x}&Y={y}&L={z}&tk=174705aebfe31b79b3587279e211cb9a',
              subdomains: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              id: 'tdtSatelliteAnnotion',
              urlTemplate:
                '//t{s}.tianditu.gov.cn/DataServer?T=cia_w&X={x}&Y={y}&L={z}&tk=174705aebfe31b79b3587279e211cb9a',
              subdomains: [0, 1, 2, 3, 4, 5, 6, 7],
            },
          ],
        },
        {
          id: '天地图 Terrain',
          visible: false,
          children: [
            {
              id: 'tdtTerrainMap',
              urlTemplate:
                '//t{s}.tianditu.gov.cn/DataServer?T=ter_w&X={x}&Y={y}&L={z}&tk=174705aebfe31b79b3587279e211cb9a',
              subdomains: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              id: 'tdtTerrainAnnotion',
              urlTemplate:
                '//t{s}.tianditu.gov.cn/DataServer?T=cta_w&X={x}&Y={y}&L={z}&tk=174705aebfe31b79b3587279e211cb9a',
              subdomains: [0, 1, 2, 3, 4, 5, 6, 7],
            },
          ],
        },
        {
          id: '谷歌 Normal',
          urlTemplate:
            '//www.google.cn/maps/vt?lyrs=m@189&gl=cn&x={x}&y={y}&z={z}',
          subdomains: [],
          visible: false,
        },
        {
          id: '谷歌 Satellite',
          visible: false,
          children: [
            {
              id: 'GoogleSatelliteMap',
              urlTemplate:
                '//www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}',
              subdomains: [],
            },
            {
              id: 'GoogleSatelliteAnnotion',
              urlTemplate:
                '//www.google.cn/maps/vt?lyrs=y@189&gl=cn&x={x}&y={y}&z={z}',
              subdomains: [],
            },
          ],
        },
        {
          id: '百度',
          urlTemplate:
            'https://maponline{s}.bdimg.com/tile/?qt=vtile&x={x}&y={y}&z={z}&styles=pl&scaler=2&udt=',
          subdomains: [0, 1, 2, 3],
          spatialReference: {
            projection: 'baidu',
          },
          tileSystem: [1, 1, 0, 0],
          visible: false,
        },
        {
          id: '百度 卫星地图',
          urlTemplate:
            'https://maponline{s}.bdimg.com/starpic/?qt=satepc&u=x={x};y={y};z={z};v=009;type=sate&fm=46&app=webearth2&v=009&udt=',
          subdomains: [0, 1, 2, 3],
          spatialReference: { projection: 'baidu' },
          tileSystem: [1, 1, 0, 0],
          visible: false,
        },
        {
          id: '百度 卫星地图 + 道路标记',
          visible: false,
          children: [
            {
              id: '百度 卫星地图',
              urlTemplate:
                'https://maponline{s}.bdimg.com/starpic/?qt=satepc&u=x={x};y={y};z={z};v=009;type=sate&fm=46&app=webearth2&v=009&udt=',
              subdomains: [0, 1, 2, 3],
              spatialReference: { projection: 'baidu' },
              tileSystem: [1, 1, 0, 0],
            },
            {
              id: '百度 道路标记',
              urlTemplate:
                'https://maponline{s}.bdimg.com/tile/?qt=vtile&x={x}&y={y}&z={z}&styles=sl&showtext=1&v=083&udt=',
              subdomains: [0, 1, 2, 3],
              spatialReference: { projection: 'baidu' },
              tileSystem: [1, 1, 0, 0],
            },
          ],
        },
      ],
    }
  },
  computed: {
    markerPosition() {
      return this.markerPositionStr
        ? this.markerPositionStr.split(',')
        : [116.397495, 39.907967]
    },
  },
  methods: {
    mapReady() {
      const map = this.$refs.map.getMap()
    },
    onMapClick(e) {
      console.log(e)
    },
    offset(tOptions, z) {
      if (!tOptions) {
        return [0, 0]
      }

      const map = this.$refs.map.getMap()
      const center = map.getCenter()

      const c = this.$gcoord.transform(
        center.toArray(),
        this.$gcoord[tOptions.from],
        this.$gcoord[tOptions.to]
      )

      const offset = map
        .coordToPoint(center, z)
        .sub(map.coordToPoint(new this.$maptalks.Coordinate(c), z))
      return offset._round().toArray()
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
