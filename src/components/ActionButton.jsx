import { Link } from 'react-router-dom'

const variants = {
  primary: 'btn-primary',
  light: 'btn-light',
  outline: 'btn-outline',
}

export default function ActionButton({
  to,
  href,
  variant = 'primary',
  icon: Icon,
  children,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `${variants[variant]} ${className}`.trim()
  const content = (
    <>
      <span>{children}</span>
      {Icon ? <Icon size={17} strokeWidth={2} aria-hidden="true" /> : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
