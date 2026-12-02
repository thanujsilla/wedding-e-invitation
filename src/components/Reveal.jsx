import { useInView } from '../lib/useInView'

// Fades + slides its children in the first time they scroll into view.
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, seen] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
