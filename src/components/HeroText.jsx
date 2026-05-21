import { useEffect, useRef, useState } from 'react'
import './HeroText.css'

export default function HeroText() {
  const nameRef = useRef(null)
  const roleRefs = useRef([])
  const bioRef = useRef(null)
  const [visible, setVisible] = useState({
    name: false,
    role0: false,
    role1: false,
    role2: false,
    bio: false,
  })

  useEffect(() => {
    const targets = [
      { ref: nameRef, key: 'name' },
      { ref: (el) => (roleRefs.current[0] = el), key: 'role0' },
      { ref: (el) => (roleRefs.current[1] = el), key: 'role1' },
      { ref: (el) => (roleRefs.current[2] = el), key: 'role2' },
      { ref: bioRef, key: 'bio' },
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.dataset.observe
            if (key) {
              setVisible((prev) => ({ ...prev, [key]: true }))
            }
          }
        })
      },
      { threshold: 0.2 },
    )

    const elements = [
      nameRef.current,
      roleRefs.current[0],
      roleRefs.current[1],
      roleRefs.current[2],
      bioRef.current,
    ]

    elements.forEach((element) => {
      if (element) observer.observe(element)
    })

    return () => {
      elements.forEach((element) => {
        if (element) observer.unobserve(element)
      })
      observer.disconnect()
    }
  }, [])

  return (
    <section className="hero-text">
      <div
        ref={nameRef}
        className={`hero-text-column hero-text-name ${visible.name ? 'visible' : ''}`}
        data-observe="name"
      >
        <div className="hero-text-line">Erron</div>
        <div className="hero-text-line">Lolha</div>
      </div>

      <div className="hero-text-column hero-text-roles">
        <div
          ref={(el) => (roleRefs.current[0] = el)}
          className={`role-line ${visible.role0 ? 'visible' : ''}`}
          data-observe="role0"
        >
          Product designer
        </div>
        <div
          ref={(el) => (roleRefs.current[1] = el)}
          className={`role-line ${visible.role1 ? 'visible' : ''}`}
          data-observe="role1"
        >
          UX researcher
        </div>
        <div
          ref={(el) => (roleRefs.current[2] = el)}
          className={`role-line ${visible.role2 ? 'visible' : ''}`}
          data-observe="role2"
        >
          Writer
        </div>
      </div>

      <div
        ref={bioRef}
        className={`hero-text-column hero-text-bio ${visible.bio ? 'visible' : ''}`}
        data-observe="bio"
      >
        <p>
          A designer focused on human experience. Currently Based in{' '}
          <span className="hero-text-highlight">Seoul</span> &{' '}
          <span className="hero-text-highlight">Jakarta</span>. I believe that
          experience can't be imposed on other people and only through personal
          experience we can understand them.
        </p>
      </div>
    </section>
  )
}
