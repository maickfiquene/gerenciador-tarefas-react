import clsx from 'clsx'

const variantes = {
  info: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
}

function Badge({ variant = 'info', children }) {
  return (
    <span className={clsx('inline-block rounded-full px-3 py-1 text-xs font-semibold', variantes[variant])}>
      {children}
    </span>
  )
}

export default Badge
