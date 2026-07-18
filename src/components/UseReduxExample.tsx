import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'

type State = {
  count: number
  todos: string[]
}

type Action =
  | { type: 'increment' }
  | { type: 'addTodo'; payload: string }
  | { type: 'clear' }

type StoreContextType = {
  state: State
  dispatch: Dispatch<Action>
}

const initialState: State = {
  count: 0,
  todos: ['Learn React'],
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + 1 }
    case 'addTodo':
      return { ...state, todos: [...state.todos, action.payload] }
    case 'clear':
      return initialState
    default:
      return state
  }
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  )
}

function useRedux() {
  const context = useContext(StoreContext)

  if (!context) {
    throw new Error('useRedux must be used inside a StoreProvider')
  }

  return context
}

function CounterPanel() {
  const { state, dispatch } = useRedux()

  return (
    <div style={{ marginBottom: '1rem' }}>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
    </div>
  )
}

function TodoPanel() {
  const { state, dispatch } = useRedux()

  return (
    <div>
      <p>Todo list:</p>
      <ul>
        {state.todos.map((todo) => (
          <li key={todo}>{todo}</li>
        ))}
      </ul>
      <button
        onClick={() => dispatch({ type: 'addTodo', payload: 'New task' })}
        style={{ marginRight: '0.5rem' }}
      >
        Add task
      </button>
      <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
    </div>
  )
}

export default function UseReduxExample() {
  return (
    <StoreProvider>
      <CounterPanel />
      <TodoPanel />
    </StoreProvider>
  )
}
