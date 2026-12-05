import clsx from 'clsx'

const variantes = {
  success: 'bg-green-100 text-green-800',
  error: 'bg-red-100 text-red-800',
  warning: 'bg-yellow-100 text-yellow-800',
}

function Alert({ variant = 'success', children }) {
  return (
    <div role="alert" className={clsx('rounded-md px-4 py-3', variantes[variant])}>
      {children}
    </div>
  )
}

export default Alert
