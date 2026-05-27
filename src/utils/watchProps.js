import { capitalize } from './capitalize'
import { omit } from './omit'

/**
 * 地图属性监听绑定
 * @param {Vue} vueInstance vue 实例
 * @param {Object} mapElement 地图实例
 * @param {string | string[] | undefined } omitProps 不需要监听的属性,如果没有默认使用 vue 实例上的属性
 */
export const watchProps = (vueInstance, mapElement, omitProps) => {
  let currentProps = vueInstance.$options.props

  if (omitProps) {
    currentProps = omit(currentProps, omitProps)
  }

  Object.entries(currentProps).forEach(([propKey, propVal]) => {
    const deep =
      propVal.type === Object ||
      propVal.type === Array ||
      Array.isArray(propVal.type)
    const methodName = `set${capitalize(propKey)}`

    switch (true) {
      case propVal.custom && !!vueInstance[methodName]:
        vueInstance.$watch(
          propKey,
          (val, oldVal) => {
            vueInstance[methodName](val, oldVal)
          },
          { deep }
        )
        break
      // case !!mapElement[methodName] && propKey !== 'options':
      case !!mapElement[methodName]:
        vueInstance.$watch(propKey, (val) => mapElement[methodName](val), {
          deep,
        })
        break
      default:
        // propKey !== 'options' &&
        vueInstance.$watch(
          propKey,
          (val) => (mapElement.options[propKey] = val),
          {
            deep,
          }
        )
    }
  })
}
