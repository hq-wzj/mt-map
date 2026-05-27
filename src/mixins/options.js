import { mergeProps } from '../utils'

export default {
  props: {
    options: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    mergeOptions() {
      return mergeProps(this)
    },
  },
  methods: {},
}
