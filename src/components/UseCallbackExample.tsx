import { useCallback, useState } from 'react'

type ActionButtonProps = {
  onClick: () => void
  label: string
}

function ActionButton({ onClick, label }: ActionButtonProps) {
  return <button onClick={onClick}>{label}</button>
}

export default function UseCallbackExample() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  const increment = useCallback(() => {
    setCount((prev) => prev + 1)
  }, [])

  const reset = useCallback(() => {
    setCount(0)
  }, [])

  return (
    <div>
      <p>Count: {count}</p>
      <p>Type a name and notice that the button handlers stay stable.</p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type here"
        style={{ marginBottom: '0.5rem' }}
      />
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <ActionButton onClick={increment} label="Increase" />
        <ActionButton onClick={reset} label="Reset" />
      </div>
      <p>Name: {name || '—'}</p>
    </div>
  )
}
