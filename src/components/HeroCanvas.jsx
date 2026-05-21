import { useEffect, useRef, useState } from 'react'
import './HeroCanvas.css'

const imageSources = [
  'https://www.figma.com/api/mcp/asset/35f20dc0-7e6c-4212-b28e-772269fb7d64',
  'https://www.figma.com/api/mcp/asset/003140f3-5de5-44b3-ae7f-fec3582c3b90',
  'https://www.figma.com/api/mcp/asset/4a055efd-f82a-4ccb-902d-70566a4edcb4',
  'https://www.figma.com/api/mcp/asset/044ff3f9-857e-4daa-aa0f-22ba5d25ddc9',
  'https://www.figma.com/api/mcp/asset/1f62601f-27ab-4403-9b88-da214437982e',
  'https://www.figma.com/api/mcp/asset/28c65396-f9bf-4c33-a7a0-7c11b8900c18',
  'https://www.figma.com/api/mcp/asset/c53ced1d-a65b-450f-82a0-b3f29de1d328',
  'https://www.figma.com/api/mcp/asset/83c4f0ff-8969-4fd6-b556-65fc89f3ac63',
  'https://www.figma.com/api/mcp/asset/d8e4fd62-3234-4067-98d1-0610986afb8e',
  'https://www.figma.com/api/mcp/asset/cfcce60c-c3fd-474f-8b6d-dc6e49607aae',
]

const decorativeChars = ['가', '나', '다', 'ꦲ', 'ꦤ', 'ꦕ', 'ꦏ', 'ꦫ', 'A', 'B', 'C']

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
      width: randomBetween(100, 220),
      rotation: randomBetween(-15, 15),
      zIndex: index + 1,
    })),
  )

  const [decorative, setDecorative] = useState(() =>
    decorativeChars.map((char, index) => ({
      id: `decor-char-${index}`,
      char,
      top: randomBetween(4, 86),
      left: randomBetween(4, 86),
      fontSize: randomBetween(48, 64),
    })),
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
        prev.map((item) => {
          const x = randomBetween(40, Math.max(40, Math.floor(rect.width - item.width - 40)))
          const y = randomBetween(40, Math.max(40, Math.floor(rect.height - item.width - 40)))
          return { ...item, x, y }
        }),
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
            item.id === itemId
              ? {
                  ...item,
                  x: originX + deltaX,
                  y: originY + deltaY,
                }
              : item,
          ),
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
        dragStateRef.current.dragging = false
        setDraggingId(null)
        setItems((prev) =>
          prev.map((item) => {
            if (item.id !== dragStateRef.current.itemId) return item
            const container = containerRef.current
            if (!container) return item
            const rect = container.getBoundingClientRect()
            const minX = 60
            const minY = 60
            const maxX = rect.width - item.width - 60
            const maxY = rect.height - item.width - 60
            const clampedX = Math.min(Math.max(item.x, minX), Math.max(minX, maxX))
            const clampedY = Math.min(Math.max(item.y, minY), Math.max(minY, maxY))
            return { ...item, x: clampedX, y: clampedY }
          }),
        )
      }

      if (drawStateRef.current.drawing) {
        drawStateRef.current.drawing = false
        const canvas = canvasRef.current
        if (canvas) {
          canvas.style.transition = 'opacity 0.8s ease'
          canvas.style.opacity = '0'
          if (fadeTimerRef.current) {
            window.clearTimeout(fadeTimerRef.current)
          }
          fadeTimerRef.current = window.setTimeout(() => {
            const ctx = canvas.getContext('2d')
            if (ctx) {
              ctx.clearRect(0, 0, canvas.width, canvas.height)
            }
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
      if (fadeTimerRef.current) {
        window.clearTimeout(fadeTimerRef.current)
      }
    }
  }, [])

  const handleItemMouseDown = (event, itemId) => {
    event.stopPropagation()
    const item = items.find((entry) => entry.id === itemId)
    if (!item) return

    const container = containerRef.current
    if (!container) return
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
        entry.id === itemId ? { ...entry, zIndex: highestZRef.current } : entry,
      ),
    )
    setDraggingId(itemId)
  }

  const handleCanvasMouseDown = (event) => {
    const targetItem = event.target.closest('.hero-item')
    if (targetItem) return

    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const rect = container.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (fadeTimerRef.current) {
      window.clearTimeout(fadeTimerRef.current)
      fadeTimerRef.current = null
      canvas.style.transition = 'none'
      canvas.style.opacity = '1'
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }

    drawStateRef.current = { drawing: true, lastX: x, lastY: y }
    canvas.style.opacity = '1'
  }

  return (
    <div className="hero-canvas-wrapper">
      <div
        className="hero-canvas"
        ref={containerRef}
        onMouseDown={handleCanvasMouseDown}
      >
        <canvas ref={canvasRef} className="hero-draw-canvas" />

        {decorative.map((item) => (
          <span
            key={item.id}
            className="decorative-char"
            style={{ top: `${item.top}%`, left: `${item.left}%`, fontSize: `${item.fontSize}px` }}
          >
            {item.char}
          </span>
        ))}

        {items.map((item) => (
          <div
            key={item.id}
            className={`hero-item ${draggingId === item.id ? 'dragging' : ''}`}
            data-draggable="true"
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
