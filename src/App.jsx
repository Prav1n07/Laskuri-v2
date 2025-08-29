import { useReducer, useContext, createContext } from "react";
import "./App.css";

const initialState = { count: 0 };

function laskinReducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      throw new Error();
  }
}

const LaskinContext = createContext();

function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(laskinReducer, initialState);
  return (
    <LaskinContext.Provider value={{ state, dispatch }}>
      {children}
    </LaskinContext.Provider>
  );
}

function App() {

  return (
    <>
      <CounterProvider>
        <Counter />
      </CounterProvider>
    </>
  );
}

function Counter() {
  const { state, dispatch } = useContext(LaskinContext);

  return (
    <div>
      <h2>{state.count}</h2>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}


export default App;
