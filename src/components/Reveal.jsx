import { useReveal } from '../hooks/useReveal.js'

export default function Reveal({ children, className = '', as: Tag = 'div', ...rest }) {
  const [ref, visible] = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
