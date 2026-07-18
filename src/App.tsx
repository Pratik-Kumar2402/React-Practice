import './App.css'
import UseEffectExample from './components/UseEffectExample.tsx'
import UseContextExample from './components/UseContextExample.tsx'
import UseSearchParamsExample from './components/UseSearchParamsExample.tsx'
import UseMemoExample from './components/UseMemoExample.tsx'
import UseRefExample from './components/UseRefExample.tsx'
import UseReducerExample from './components/UseReducerExample.tsx'
import UseStateExample from './components/UseStateExample.tsx'
import UseCallbackExample from './components/UseCallbackExample.tsx'
import UseReduxExample from './components/UseReduxExample.tsx'

function App() {
  return (
    <div className="app-shell">
      <h1 className="page-title">React Hooks Examples</h1>
      <p className="page-intro">
        This page groups each React hook example into its own section so you can learn them one by one.
      </p>

      <section className="section-card">
        <h2>Section 1: useState Example</h2>
        <p>
          useState helps a component remember values such as counters, text, or toggles and update them when the user interacts with the UI.
        </p>
        <UseStateExample />
      </section>

      <section className="section-card">
        <h2>Section 2: useEffect Example</h2>
        <p>
          useEffect runs code after a component renders, which is useful for things like updating the page title, fetching data, or starting timers.
        </p>
        <UseEffectExample />
      </section>

      <section className="section-card">
        <h2>Section 3: useRef Example</h2>
        <p>
          useRef stores a value that stays the same across renders without causing the component to re-render again.
        </p>
        <UseRefExample />
      </section>

      <section className="section-card">
        <h2>Section 4: useReducer Example</h2>
        <p>
          useReducer is helpful when state becomes more complex, especially for flows like shopping carts, forms, or multi-step actions.
        </p>
        <UseReducerExample />
      </section>

      <section className="section-card">
        <h2>Section 5: useMemo Example</h2>
        <p>
          useMemo remembers the result of a calculation so React does not recompute it unnecessarily when unrelated state changes.
        </p>
        <UseMemoExample />
      </section>

      <section className="section-card">
        <h2>Section 6: useSearchParams Example</h2>
        <p>
          useSearchParams lets you read and update the browser URL query string, which is useful for filters, search values, and shareable links.
        </p>
        <UseSearchParamsExample />
      </section>

      <section className="section-card">
        <h2>Section 7: useContext Example</h2>
        <p>
          useContext lets components access shared data without passing props through every level of the component tree.
        </p>
        <UseContextExample />
      </section>

      <section className="section-card">
        <h2>Section 8: useCallback Example</h2>
        <p>
          useCallback helps keep function references stable between renders, which is useful when passing handlers to child components.
        </p>
        <UseCallbackExample />
      </section>

      <section className="section-card">
        <h2>Section 9: Redux-style Example</h2>
        <p>
          This example shows a simple Redux-style pattern using a central store and reducer to manage shared state in a predictable way.
        </p>
        <UseReduxExample />
      </section>
    </div>
  )
}

export default App
