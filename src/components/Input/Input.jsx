import { useId } from 'react'
import clsx from 'clsx'

const variantes = {
  default: 'border-slate-300 focus:ring-blue-500',
  error: 'border-red-500 focus:ring-red-500',
}

function Input({ label, variant = 'default', ...props }) {
  const id = useId()

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        className={clsx('rounded-md border bg-white px-3 py-2 focus:outline-none focus:ring-2', variantes[variant])}
        {...props}
      />
    </div>
  )
}

export default Input
