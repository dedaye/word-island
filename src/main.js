function assetUrl(path) {
  return typeof embedded === 'undefined' ? path : embedded[path]
}
boot()
