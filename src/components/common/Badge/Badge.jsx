import './Badge.scss'

export default function Badge({
  children,
  variant = 'primary',
  icon,
  className = '',
}) {
  return (
    <span className={`badge badge--${variant} ${className}`}>
      {icon && <span className="material-symbols-outlined">{icon}</span>}
      {children}
    </span>
  )
}
