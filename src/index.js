import * as maptalks from 'maptalks'

import './utils/customMapOptions'

// Components
import MtMap from './components/MtMap.vue'

import MtMapGroupTileLayer from './components/layers/MtMapGroupTileLayer.vue'
import MtMapTileLayer from './components/layers/MtMapTileLayer.vue'
import MtMapVectorLayer from './components/layers/MtMapVectorLayer.vue'
import MtMapWmsLayer from './components/layers/MtMapWmsLayer.vue'
import MtMapImageLayer from './components/layers/MtMapImageLayer.vue'
import MtMapParticleLayer from './components/layers/MtMapParticleLayer.vue'

import MtMapMarker from './components/geometries/MtMapMarker.vue'
import MtMapLabel from './components/geometries/MtMapLabel.vue'
import MtMapLineString from './components/geometries/MtMapLineString.vue'
import MtMapPolygon from './components/geometries/MtMapPolygon.vue'
import MtMapCircle from './components/geometries/MtMapCircle.vue'
import MtMapEllipse from './components/geometries/MtMapEllipse.vue'
import MtMapRectangle from './components/geometries/MtMapRectangle.vue'
import MtMapSector from './components/geometries/MtMapSector.vue'
import MtMapTextBox from './components/geometries/MtMapTextBox.vue'

import MtMapMultiPoint from './components/multiGeometries/MtMapMultiPoint.vue'
import MtMapMultiLineString from './components/multiGeometries/MtMapMultiLineString.vue'
import MtMapMultiPolygon from './components/multiGeometries/MtMapMultiPolygon.vue'

import MtMapAttribution from './components/controllers/MtMapAttribution.vue'
import MtMapOverview from './components/controllers/MtMapOverview.vue'
import MtMapPanel from './components/controllers/MtMapPanel.vue'
import MtMapScale from './components/controllers/MtMapScale.vue'
import MtMapToolbar from './components/controllers/MtMapToolbar.vue'
import MtMapZoom from './components/controllers/MtMapZoom.vue'
import MtMapLayerSwitcher from './components/controllers/MtMapLayerSwitcher.vue'
import MtMapCompass from './components/controllers/MtMapCompass.vue'
import MtMapSearch from './components/controllers/MtMapSearch.vue'

import MtMapInfoWindow from './components/ui/MtMapInfoWindow.vue'
import MtMapTooltip from './components/ui/MtMapTooltip.vue'
import MtMapUiMarker from './components/ui/MtMapUiMarker.vue'
import MtMapMenu from './components/ui/MtMapMenu.vue'

import MtMapDrawTool from './components/tools/MtMapDrawTool.vue'
import MtMapDistanceTool from './components/tools/MtMapDistanceTool.vue'
import MtMapAreaTool from './components/tools/MtMapAreaTool.vue'

// plugin
import MtMapMarkerClusterLayer from './components/plugin/MtMapMarkerClusterLayer.vue'
import MtMapUiMarkerClusterLayer from './components/plugin/MtMapUiMarkerClusterLayer.vue'
import MtMapRoutePlayer from './components/plugin/MtMapRoutePlayer.vue'

const components = [
  MtMap,

  MtMapGroupTileLayer,
  MtMapTileLayer,
  MtMapVectorLayer,
  MtMapWmsLayer,
  MtMapImageLayer,
  MtMapParticleLayer,

  MtMapMarker,
  MtMapLabel,
  MtMapPolygon,
  MtMapLineString,
  MtMapCircle,
  MtMapEllipse,
  MtMapRectangle,
  MtMapSector,
  MtMapTextBox,

  MtMapMultiPoint,
  MtMapMultiLineString,
  MtMapMultiPolygon,

  MtMapAttribution,
  MtMapOverview,
  MtMapPanel,
  MtMapScale,
  MtMapToolbar,
  MtMapZoom,
  MtMapLayerSwitcher,
  MtMapCompass,
  MtMapSearch,

  MtMapDrawTool,
  MtMapDistanceTool,
  MtMapAreaTool,

  MtMapInfoWindow,
  MtMapTooltip,
  MtMapUiMarker,
  MtMapMenu,

  // plugin
  MtMapRoutePlayer,
  MtMapMarkerClusterLayer,
  MtMapUiMarkerClusterLayer,
]

const install = (Vue) => {
  components.forEach((comp) => {
    Vue.component(comp.name, comp)
  })
}

export default {
  maptalks,
  install,
  MtMap,
  MtMapGroupTileLayer,
  MtMapTileLayer,
  MtMapVectorLayer,
  MtMapWmsLayer,
  MtMapImageLayer,
  MtMapParticleLayer,
  MtMapMarker,
  MtMapLabel,
  MtMapPolygon,
  MtMapLineString,
  MtMapCircle,
  MtMapEllipse,
  MtMapRectangle,
  MtMapSector,
  MtMapMultiPoint,
  MtMapMultiLineString,
  MtMapMultiPolygon,
  MtMapAttribution,
  MtMapOverview,
  MtMapPanel,
  MtMapScale,
  MtMapToolbar,
  MtMapZoom,
  MtMapLayerSwitcher,
  MtMapCompass,
  MtMapSearch,
  MtMapDrawTool,
  MtMapDistanceTool,
  MtMapAreaTool,
  MtMapInfoWindow,
  MtMapTooltip,
  MtMapUiMarker,
  MtMapMenu,
  MtMapMarkerClusterLayer,
  MtMapUiMarkerClusterLayer,
  MtMapRoutePlayer,
}
