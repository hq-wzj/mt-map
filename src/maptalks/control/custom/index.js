import * as maptalks from 'maptalks'

const options = {
  position: 'top-left',
  content: '',
}

class CustomControl extends maptalks.control.Control {
  buildOn(map) {
    let dom = this.options['content']
    return dom
  }

  update() {
    return maptalks.control.Control.prototype.update.call(this)
  }

  setContent(content) {
    const old = this.options['content']
    this.options['content'] = content
    this.fire('contentchange', {
      old: old,
      new: content,
    })
    if (this.isVisible()) {
      this.update()
    }
    return this
  }

  getContent() {
    return this.options['content']
  }

  onAdd() {}

  onRemove() {}
}

CustomControl.mergeOptions(options)

export default CustomControl
