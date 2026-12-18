import { Link, useNavigate } from 'react-router-dom'

// Path-based link (e.g. /services) that always smooth-scrolls to its section,
// even when clicked again while already on that URL.
export default function NavLink({ to, children, onClick, ...rest }) {
  const navigate = useNavigate()

  const handleClick = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(to, { state: { scrollAt: Date.now() } })
  }

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  )
}
