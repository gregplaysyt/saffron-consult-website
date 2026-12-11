import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

// Custom dropdown that replaces the browser's default <select> in the hero
// enquiry bar, so it can be styled to match the site instead of the OS.
export default function HeroDropdown({
  id,
  label,
  icon,
  placeholder,
  options,
  value,
  onChange,
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    function onEscape(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('keydown', onEscape)
    }
  }, [])

  const selected = options.find((o) => o.value === value)
  const display = selected ? selected.label : placeholder

  return (
    <div className={`hero-dropdown${open ? ' is-open' : ''}`} ref={ref}>
      <span className="hero-dropdown__label" id={`${id}-label`}>
        {label}
      </span>
      <button
        type="button"
        className="hero-dropdown__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="hero-dropdown__value">
          {icon && <Icon name={icon} size={18} />}
          <span className={selected ? '' : 'hero-dropdown__placeholder'}>{display}</span>
        </span>
        <Icon name="chevron" size={16} className="hero-dropdown__chevron" />
      </button>

      {open && (
        <ul className="hero-dropdown__menu" role="listbox" aria-labelledby={`${id}-label`}>
          {options.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value}>
              <button
                type="button"
                className={`hero-dropdown__option${o.value === value ? ' is-selected' : ''}`}
                onClick={() => {
                  onChange(o.value)
                  setOpen(false)
                }}
              >
                {o.label}
                {o.value === value && <Icon name="check" size={16} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
