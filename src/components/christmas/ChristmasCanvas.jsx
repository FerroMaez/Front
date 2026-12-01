import { useEffect, useRef } from 'react'

export default function ChristmasCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = canvas.width = window.innerWidth
    let h = canvas.height = window.innerHeight
    let animId
    let mouseX = -200
    let mouseY = -200
    let lastMouse = 0

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      copos.forEach(c => { c.x = Math.random() * w; c.y = Math.random() * h })
    }
    window.addEventListener('resize', onResize)

    // --- NIEVE (reducida a 40 copos) ---
    const copos = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.8,
      sy: Math.random() * 0.8 + 0.3,
      sx: Math.random() * 0.4 - 0.2,
      o: Math.random() * 0.5 + 0.2
    }))

    // --- TRINEO ---
    const santa = { x: -350, y: h * 0.16, baseY: h * 0.16, speed: 2.5, tick: 0 }
    let estela = []

    // --- MOUSE PARTICLES ---
    let mouseParticles = []

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      const now = Date.now()
      if (now - lastMouse < 60) return
      lastMouse = now
      for (let i = 0; i < 2; i++) {
        const a = Math.random() * Math.PI * 2
        mouseParticles.push({
          x: mouseX + (Math.random() - 0.5) * 10,
          y: mouseY + (Math.random() - 0.5) * 10,
          vx: Math.cos(a) * (Math.random() * 1.2 + 0.2),
          vy: Math.sin(a) * (Math.random() * 1.2 + 0.2) + 0.4,
          s: Math.random() * 2.5 + 1,
          a: 1,
          d: Math.random() * 0.025 + 0.018,
          t: Math.random() > 0.5,
          r: Math.random() * Math.PI * 2,
          rs: (Math.random() - 0.5) * 0.08,
        })
      }
    }

    const onClick = (e) => {
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = Math.random() * 3.5 + 1.5
        mouseParticles.push({
          x: e.clientX, y: e.clientY,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          s: Math.random() * 3.5 + 2, a: 1,
          d: Math.random() * 0.018 + 0.01,
          t: Math.random() > 0.3,
          r: Math.random() * Math.PI * 2,
          rs: (Math.random() - 0.5) * 0.12,
        })
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('click', onClick)

    function drawReno(x, y, fase, rudolph) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(Math.sin(fase) * 0.07)
      ctx.strokeStyle = '#5c3a21'; ctx.lineWidth = 2.5; ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(-10, 5); ctx.lineTo(-16 - Math.sin(fase) * 5, 16)
      ctx.moveTo(-6, 5); ctx.lineTo(-8 + Math.sin(fase) * 5, 16)
      ctx.moveTo(10, 4); ctx.lineTo(16 + Math.cos(fase) * 6, 15)
      ctx.moveTo(13, 4); ctx.lineTo(19 - Math.cos(fase) * 6, 15)
      ctx.stroke()
      ctx.fillStyle = '#7a4b2a'
      ctx.beginPath(); ctx.ellipse(0, 2, 14, 6, -0.1, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(18, -11); ctx.lineTo(23, -9); ctx.lineTo(15, 4); ctx.fill()
      ctx.beginPath(); ctx.ellipse(20, -11, 5.5, 3.5, 0.2, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#d4b483'; ctx.lineWidth = 1.3
      ctx.beginPath(); ctx.moveTo(18, -14); ctx.lineTo(15, -22); ctx.moveTo(16, -19); ctx.lineTo(20, -21); ctx.stroke()
      if (rudolph) {
        ctx.fillStyle = '#ff2a2a'; ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 8
        ctx.beginPath(); ctx.arc(26, -10, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0
      }
      ctx.restore()
    }

    function drawSanta(x, y) {
      ctx.save(); ctx.translate(x, y)
      ctx.fillStyle = '#5e3023'; ctx.beginPath(); ctx.arc(-18, -6, 12, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#c81d25'; ctx.beginPath(); ctx.arc(-2, -6, 10, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#ffdbac'; ctx.beginPath(); ctx.arc(0, -18, 5.5, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(2, -16, 4.5, 0, Math.PI); ctx.fill()
      ctx.fillStyle = '#c81d25'; ctx.beginPath(); ctx.moveTo(-5, -21); ctx.lineTo(5, -21); ctx.lineTo(-8, -28); ctx.fill()
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-9, -28, 2.2, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#9e191f'; ctx.beginPath()
      ctx.moveTo(-30, -7); ctx.quadraticCurveTo(-23, 9, 14, 7); ctx.lineTo(20, -3); ctx.quadraticCurveTo(5, 0, -30, -7); ctx.fill()
      ctx.strokeStyle = '#f8b229'; ctx.lineWidth = 1.8; ctx.stroke()
      ctx.lineWidth = 2.2; ctx.beginPath()
      ctx.moveTo(-32, 13); ctx.lineTo(18, 13); ctx.quadraticCurveTo(26, 13, 26, 6)
      ctx.moveTo(-18, 7); ctx.lineTo(-18, 13); ctx.moveTo(7, 7); ctx.lineTo(7, 13); ctx.stroke()
      ctx.restore()
    }

    function drawSparkle(x, y, s, alpha, color) {
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = alpha
      ctx.fillStyle = color; ctx.shadowColor = '#ffd700'; ctx.shadowBlur = 6
      ctx.beginPath()
      ctx.moveTo(0, -s * 2); ctx.quadraticCurveTo(0, 0, s * 2, 0)
      ctx.quadraticCurveTo(0, 0, 0, s * 2); ctx.quadraticCurveTo(0, 0, -s * 2, 0)
      ctx.quadraticCurveTo(0, 0, 0, -s * 2); ctx.fill()
      ctx.restore()
    }

    function drawMouseFlake(x, y, s, rot, alpha) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = alpha
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.8; ctx.shadowColor = '#add8ff'; ctx.shadowBlur = 4
      for (let i = 0; i < 6; i++) {
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s)
        ctx.moveTo(0, -s * 0.5); ctx.lineTo(-s * 0.2, -s * 0.65)
        ctx.moveTo(0, -s * 0.5); ctx.lineTo(s * 0.2, -s * 0.65)
        ctx.stroke(); ctx.rotate(Math.PI / 3)
      }
      ctx.restore()
    }

    function animate() {
      ctx.clearRect(0, 0, w, h)
      santa.tick += 0.15

      // Nieve
      for (const c of copos) {
        c.y += c.sy; c.x += c.sx
        if (c.y > h) { c.y = -4; c.x = Math.random() * w }
        if (c.x > w) c.x = 0; if (c.x < 0) c.x = w
        ctx.globalAlpha = c.o; ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalAlpha = 1

      // Trineo
      santa.x += santa.speed
      santa.y = santa.baseY + Math.sin(santa.tick * 0.25) * 12
      if (santa.x > w + 400) { santa.x = -350; santa.baseY = h * (0.1 + Math.random() * 0.14) }

      // Estela dorada (máx 120 partículas)
      if (estela.length < 120) {
        for (let i = 0; i < 2; i++) {
          estela.push({
            x: santa.x - 30 + (Math.random() * 8 - 4),
            y: santa.y + 7 + (Math.random() * 10 - 5),
            vx: -Math.random() * 1 - 0.2, vy: (Math.random() - 0.5) * 0.5,
            s: Math.random() * 2 + 0.8, a: 1,
            d: Math.random() * 0.014 + 0.008,
            c: Math.random() > 0.3 ? '#ffe885' : '#fff'
          })
        }
      }
      for (let i = estela.length - 1; i >= 0; i--) {
        const p = estela[i]; p.x += p.vx; p.y += p.vy; p.a -= p.d
        if (p.a <= 0) { estela.splice(i, 1) } else { drawSparkle(p.x, p.y, p.s, p.a, p.c) }
      }

      // Riendas
      ctx.strokeStyle = 'rgba(248,178,41,0.65)'; ctx.lineWidth = 1; ctx.shadowBlur = 0; ctx.globalAlpha = 1
      ctx.beginPath(); ctx.moveTo(santa.x + 14, santa.y - 1); ctx.lineTo(santa.x + 215, santa.y - 7); ctx.stroke()

      // Renos
      const renoPos = [70, 115, 160, 210]
      renoPos.forEach((off, i) => {
        drawReno(santa.x + off, santa.y + Math.sin(santa.tick * 0.25 + i * 0.5) * 5, santa.tick + i * 0.8, i === 3)
      })
      drawSanta(santa.x, santa.y)

      // Cursor glow
      if (mouseX > 0) {
        const g = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 20)
        g.addColorStop(0, 'rgba(173,216,255,0.2)'); g.addColorStop(1, 'rgba(173,216,255,0)')
        ctx.globalAlpha = 1; ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(mouseX, mouseY, 20, 0, Math.PI * 2); ctx.fill()
      }

      // Mouse particles (máx 80)
      if (mouseParticles.length > 80) mouseParticles.splice(0, mouseParticles.length - 80)
      for (let i = mouseParticles.length - 1; i >= 0; i--) {
        const p = mouseParticles[i]
        p.x += p.vx; p.y += p.vy; p.vy += 0.015; p.vx *= 0.99; p.a -= p.d; p.r += p.rs
        if (p.a <= 0) { mouseParticles.splice(i, 1); continue }
        if (p.t) { drawMouseFlake(p.x, p.y, p.s, p.r, p.a) }
        else { drawSparkle(p.x, p.y, p.s, p.a, '#fff') }
      }

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      tabIndex={-1}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100vw', height: '100vh',
        pointerEvents: 'none', zIndex: 51,
      }}
    />
  )
}
