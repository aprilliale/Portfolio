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
import hero from '../assets/hero.png'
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
  // Gambar
  laptop, blueflower, greenflower, redflower,
  book, boookdrawing, camera, cat,
  plant, love, movie, turntable, hero,
  // Karakter Korea
  ga, na, da,
  // Karakter Jawa
  ha, ka, naJav, ra, ca,
  // Karakter Latin
  charA, charB, charC,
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
    imageSources.map((src, index) => ({
      id: `hero-item-${index}`,
      src,
      x: 0,
      y: 0,
      width: randomBetween(80, 180),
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
      setItems((prev) =>
        prev.map((item) => ({
          ...item,
          x: randomBetween(40, Math.max(40, Math.floor(rect.width - item.width - 40))),
          y: randomBetween(40, Math.max(40, Math.floor(rect.height - item.width - 40))),
        }))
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