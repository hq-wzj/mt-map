<template>
  <vue-example
    class="vue-examples"
    :file="file"
    :title="title"
    :stripComments="stripComments"
    :showLabels="showLabels"
    :showIcons="showIcons"
    :showLoader="showLoader"
    :startExpanded="startExpanded"
  >
  </vue-example>
</template>
<script>
export default {
  props: {
    file: {
      type: String,
      require: true,
      default: '',
    },
    title: {
      type: String,
      default: '',
    },
    stripComments: {
      type: Boolean,
      default: false,
    },
    showLabels: {
      type: Boolean,
      default: true,
    },
    showIcons: {
      type: Boolean,
      default: true,
    },
    showLoader: {
      type: Boolean,
      default: false,
    },
    startExpanded: {
      type: Boolean,
      default: true,
    },
  },
  mounted() {},
}
</script>
