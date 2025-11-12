
interface ComponentProps extends React.ComponentProps<'button'> {
  primary?: boolean
  size?: 'small' | 'medium' | 'large'
  label: string
}

export function Button({ primary = false, size = 'medium', label, ...props }: ComponentProps) {
  return (
    <button
      type='button'
      {...props}
    >
      {label}
    </button>
  )
}