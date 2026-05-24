import { useEffect, useRef, useState } from 'react'
import './HeroCanvas.css'

// Images
import laptop from '../assets/laptop.png'
import blueflower from '../assets/blueflower.png'
import greenflower from '../assets/greenflower.png'
import redflower from '../assets/redflower.png'
import book from '../assets/book.png'
import boookdrawing from '../assets/boookdrawing.png'
import camera from '../assets/camera.png'
import cat from '../assets/cat.png'
import plant from '../assets/plant.png'
import love from '../assets/love.png'
import movie from '../assets/movie.png'
import turntable from '../assets/turntable.png'
import baby from '../assets/baby.png'

// Characters — Korean
import ga from '../assets/가.png'
import na from '../assets/나.png'
import da from '../assets/다.png'

// Characters — Javanese
import ha from '../assets/ha.png'
import ka from '../assets/ka.png'
import naJav from '../assets/na.png'
import ra from '../assets/ra.png'
import ca from '../assets/ca.png'

// Characters — Latin
import charA from '../assets/A.png'
import charB from '../assets/B.png'
import charC from '../assets/C.png'

const imageSources = [
  // Gambar besar
  { src: laptop, width: 160 },
  { src: blueflower, width: 90 },
  { src: greenflower, width: 90 },
  { src: redflower, width: 80 },
  { src: book, width: 110 },
  { src: boookdrawing, width: 150 },
  { src: camera, width: 150 },
  { src: cat, width: 200 },
  { src: plant, width: 130 },
  { src: love, width: 120 },
  { src: movie, width: 150 },
  { src: turntable, width: 200 },
  // Karakter Korea
  { src: ga, width: 40 },
  { src: na, width: 40 },
  { src: da, width: 40 },
  // Karakter Jawa
  { src: ha, width: 40 },
  { src: ka, width: 40 },
  { src: naJav, width: 40 },
  { src: ra, width: 40 },
  { src: ca, width: 40 },
  // Karakter Latin
  { src: charA, width: 30 },
  { src: charB, width: 30 },
  { src: charC, width: 30 },
]

const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

export default function HeroCanvas() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const fadeTimerRef = useRef(null)
  const dragStateRef = useRef({ dragging: false, itemId: null, originX: 0, originY: 0, pointerX: 0, pointerY: 0 })
  const drawStateRef = useRef({ drawing: false, lastX: 0, lastY: 0 })
  const highestZRef = useRef(imageSources.length)

  const [items, setItems] = useState(() =>
    imageSources.map((item, index) => ({
      id: `hero-item-${index}`,
      src: item.src,
      x: 0,
      y: 0,
      width: item.width,
      rotation: randomBetween(-15, 15),
      zIndex: index + 1,
    }))
  )

  const [draggingId, setDraggingId] = useState(null)

  useEffect(() => {
    const resizeCanvas = () => {
      const container = containerRef.current
      const canvas = canvasRef.current
      if (!container || !canvas) return
      const rect = container.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.lineCap = 'round'
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.7)'
        ctx.lineWidth = 2
      }
    }

    const positionItems = () => {
      const container = containerRef.current
      if (!container) return
      const rect = container.getBoundingClientRect()
      const w = rect.width
      const h = rect.height

      const positions = [
        { src: laptop,       x: 0.04, y: 0.15, r: -2  },
        { src: na,           x: 0.22, y: 0.08, r: 0   },
        { src: ha,           x: 0.44, y: 0.08, r: 0   },
        { src: ra,           x: 0.73, y: 0.08, r: 0   },
        { src: boookdrawing, x: 0.57, y: 0.12, r: 3   },
        { src: turntable,    x: 0.84, y: 0.10, r: -2  },
        { src: movie,        x: 0.29, y: 0.20, r: -5  },
        { src: charA,        x: 0.23, y: 0.47, r: 0   },
        { src: ga,           x: 0.06, y: 0.53, r: 0   },
        { src: greenflower,  x: 0.15, y: 0.50, r: 8   },
        { src: redflower,    x: 0.37, y: 0.50, r: 5   },
        { src: charB,        x: 0.62, y: 0.47, r: 0   },
        { src: plant,        x: 0.73, y: 0.30, r: -3  },
        { src: charC,        x: 0.84, y: 0.47, r: 0   },
        { src: da,           x: 0.95, y: 0.53, r: 0   },
        { src: camera,       x: 0.08, y: 0.72, r: -5  },
        { src: cat,          x: 0.37, y: 0.62, r: 3   },
        { src: love,         x: 0.61, y: 0.72, r: 8   },
        { src: blueflower,   x: 0.70, y: 0.78, r: 5   },
        { src: ca,           x: 0.75, y: 0.68, r: 0   },
        { src: book,         x: 0.87, y: 0.62, r: -3  },
        { src: ka,           x: 0.21, y: 0.85, r: 0   },
        { src: naJav,        x: 0.48, y: 0.85, r: 0   },
      ]

      setItems((prev) =>
        prev.map((item) => {
          const match = positions.find((p) => p.src === item.src)
          if (!match) return item
          return {
            ...item,
            x: match.x * w,
            y: match.y * h,
            rotation: match.r,
          }
        })
      )
    }

    resizeCanvas()
    positionItems()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [])

  useEffect(() => {
    const handlePointerMove = (event) => {
      if (dragStateRef.current.dragging) {
        const { itemId, originX, originY, pointerX, pointerY } = dragStateRef.current
        const deltaX = event.clientX - pointerX
        const deltaY = event.clientY - pointerY
        setItems((prev) =>
          prev.map((item) =>
            item.id === itemId ? { ...item, x: originX + deltaX, y: originY + deltaY } : item
          )
        )
        return
      }

      if (drawStateRef.current.drawing) {
        const container = containerRef.current
        const canvas = canvasRef.current
        if (!container || !canvas) return
        const rect = container.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        ctx.beginPath()
        ctx.moveTo(drawStateRef.current.lastX, drawStateRef.current.lastY)
        ctx.lineTo(x, y)
        ctx.stroke()
        drawStateRef.current.lastX = x
        drawStateRef.current.lastY = y
      }
    }

    const handlePointerUp = () => {
      if (dragStateRef.current.dragging) {
        const itemId = dragStateRef.current.itemId
        dragStateRef.current.dragging = false
        setDraggingId(null)
        setItems((prev) =>
          prev.map((item) => {
            if (item.id !== itemId) return item
            const container = containerRef.current
            if (!container) return item
            const rect = container.getBoundingClientRect()
            const clampedX = Math.min(Math.max(item.x, 60), Math.max(60, rect.width - item.width - 60))
            const clampedY = Math.min(Math.max(item.y, 60), Math.max(60, rect.height - item.width - 60))
            return { ...item, x: clampedX, y: clampedY }
          })
        )
      }

      if (drawStateRef.current.drawing) {
        drawStateRef.current.drawing = false
        const canvas = canvasRef.current
        if (canvas) {
          canvas.style.transition = 'opacity 0.8s ease'
          canvas.style.opacity = '0'
          if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current)
          fadeTimerRef.current = setTimeout(() => {
            const ctx = canvas.getContext('2d')
            if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height)
            canvas.style.transition = 'none'
            canvas.style.opacity = '1'
            fadeTimerRef.current = null
          }, 800)
        }
      }
    }

    window.addEventListener('mousemove', handlePointerMove)
    window.addEventListener('mouseup', handlePointerUp)
    return () => {
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('mouseup', handlePointerUp)
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current)
    }
  }, [])

  const handleItemMouseDown = (event, itemId) => {
    event.stopPropagation()
    const item = items.find((entry) => entry.id === itemId)
    if (!item) return
    dragStateRef.current = {
      dragging: true,
      itemId,
      originX: item.x,
      originY: item.y,
      pointerX: event.clientX,
      pointerY: event.clientY,
    }
    highestZRef.current += 1
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === itemId ? { ...entry, zIndex: highestZRef.current } : entry
      )
    )
    setDraggingId(itemId)
  }

  const handleCanvasMouseDown = (event) => {
    if (event.target.closest('.hero-item')) return
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return
    const rect = container.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current)
      fadeTimerRef.current = null
      canvas.style.transition = 'none'
      canvas.style.opacity = '1'
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    drawStateRef.current = { drawing: true, lastX: x, lastY: y }
  }

  return (
    <div className="hero-canvas-wrapper">
      <div className="hero-canvas" ref={containerRef} onMouseDown={handleCanvasMouseDown}>
        <canvas ref={canvasRef} className="hero-draw-canvas" />

        {/* Baby — fixed center, tidak bisa di-drag */}
        <div className="baby-center">
          <img src={baby} alt="baby" draggable="false" />
        </div>

        {/* Semua item draggable */}
        {items.map((item) => (
          <div
            key={item.id}
            className={`hero-item ${draggingId === item.id ? 'dragging' : ''}`}
            onMouseDown={(event) => handleItemMouseDown(event, item.id)}
            style={{
              width: `${item.width}px`,
              transform: `translate(${item.x}px, ${item.y}px) rotate(${item.rotation}deg)`,
              zIndex: item.zIndex,
              transition: draggingId === item.id ? 'none' : 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <img src={item.src} alt="canvas asset" draggable="false" />
          </div>
        ))}
      </div>
    </div>
  )
}