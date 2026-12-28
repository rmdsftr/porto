declare module 'page-flip/dist/js/page-flip.module.js' {
  export type Point = { x: number; y: number }

  export type FlipSettings = {
    width: number
    height: number
    size: 'fixed' | 'stretch'
    startPage: number
    showCover: boolean
    autoSize: boolean
    usePortrait: boolean
    drawShadow: boolean
    maxShadowOpacity: number
    flippingTime: number
    useMouseEvents: boolean
    showPageCorners: boolean
  }

  export type Render = {
    render: (time: number) => void
    finishAnimation: () => void
  }

  export type FlipController = {
    fold: (point: Point) => void
    stopMove: () => void
  }

  export type Leaf = {
    newTemporaryCopy: () => Leaf
    setDrawingDensity: (density: 'soft' | 'hard') => void
  }

  export type PageCollection = {
    getPage: (page: number) => Leaf
    getPages: () => Leaf[]
    getFlippingPage: (direction: number) => Leaf
    getCurrentSpreadIndex: () => number
    getSpreadIndexByPage: (page: number) => number | null
    setCurrentSpreadIndex: (index: number) => void
  }

  export class PageFlip {
    constructor(host: HTMLElement, settings: Partial<FlipSettings>)
    loadFromHTML(pages: HTMLElement[]): void
    destroy(): void
    turnToPage(page: number): void
    userMove(point: Point, isTouch: boolean): void
    getUI(): { removeHandlers: () => void }
    getRender(): Render
    getFlipController(): FlipController
    getPageCollection(): PageCollection
    getBoundsRect(): { left: number; top: number; width: number; height: number; pageWidth: number }
    on(event: 'flip', callback: (event: { data: number }) => void): this
  }
}
