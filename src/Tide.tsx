import { useEffect, useRef } from 'react'

// A family of cubic curves, drawn in normalized coordinates so the print
// extends to the edges of the viewport at every aspect ratio.
export default function Tide() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    // Rasterize once per size. The compositor moves the finished layer.
    const resize = new ResizeObserver(() => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const scale = Math.min(1.5, devicePixelRatio)
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.setTransform(scale,0,0,scale,0,0)
      const mobile = width < 741
      const gradient = ctx.createLinearGradient(0,0,width,0)
      gradient.addColorStop(0,'#4879ff66')
      gradient.addColorStop(.38,'#8997f988')
      gradient.addColorStop(.68,'#304dffbb')
      gradient.addColorStop(1,'#2457ff99')
      ctx.strokeStyle = gradient
      ctx.lineWidth = mobile ? .65 : .85
      const lines = mobile ? 42 : 86
      for (let n = 0; n < lines; n++) {
        const f = n / lines
        const wave = .055 * Math.sin(.6 + 3*f)
        ctx.beginPath()
        ctx.moveTo(-2, height * (.84 + .22*f + wave))
        ctx.bezierCurveTo(.19*width,height*(1.12-.25*f), .46*width,height*(.84+.59*f+wave), .61*width,height*(.74+.22*f))
        ctx.bezierCurveTo(.76*width,height*(.64-.15*f-wave), .83*width,height*(.03+.84*f+wave), width+2,height*(.19+.44*f+wave))
        ctx.stroke()
      }

      // Bake the edge fade into the bitmap so moving it needs no live mask.
      const fade = ctx.createLinearGradient(0, 0, 0, height)
      if (mobile) fade.addColorStop(.08, 'transparent')
      fade.addColorStop(.74, 'black')
      fade.addColorStop(1, 'transparent')
      ctx.globalCompositeOperation = 'destination-in'
      ctx.fillStyle = fade
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'
    })
    resize.observe(canvas)
    return () => resize.disconnect()
  }, [])
  return (
    <div className="tide-window" aria-hidden="true">
      <div className="tide-layer"><canvas ref={ref} /></div>
    </div>
  )
}
