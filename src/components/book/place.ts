let place: { block: string; chapter: string } | null = null

export function rememberPlace(block: string, chapter: string) {
  place = { block, chapter }
  const { pathname, search } = window.location
  window.history.replaceState(window.history.state, '', chapter === 'cover' ? pathname + search : `#${chapter}`)
}

export function recallPlace() {
  const chapter = window.location.hash.slice(1) || 'cover'
  return place?.chapter === chapter ? place.block : chapter
}
