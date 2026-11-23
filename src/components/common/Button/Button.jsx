import './Button.scss'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'start',
  href,
  fullWidth = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon && iconPosition === 'start' && (
        <span className={`material-symbols-outlined ${icon === 'arrow_back' ? 'icon-arrow-left' : ''}`}>
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'end' && (
        <span className={`material-symbols-outlined ${icon === 'arrow_back' ? 'icon-arrow-left' : ''}`}>
          {icon}
        </span>
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {content}
    </button>
  )
}
