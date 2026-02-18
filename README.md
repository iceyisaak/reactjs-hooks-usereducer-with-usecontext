# ReactJS Hooks: useReducer() + useContext()

Combining `useContext` and `useReducer` is the standard "power couple" move for managing global state in React without reaching for external libraries like Redux.

Think of `useReducer` as the **brain** (logic) and `useContext` as the **nervous system** (delivery) that sends state and actions to any component in your app.

---

## The 4-Step Implementation

### 1. Define the Initial State and Reducer

First, you need to decide what your data looks like and how it should change.

```javascript
const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

```

### 2. Create the Context

Create a context object that will hold both your `state` and the `dispatch` function.

```javascript
import { createContext } from 'react';

const StateContext = createContext();

```

### 3. Build the Provider Component

This is the "wrapper" that makes the state available to your entire app. You'll call `useReducer` here and pass the results into the Provider's value.

```javascript
export const StateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StateContext.Provider value={{ state, dispatch }}>
      {children}
    </StateContext.Provider>
  );
};

```

### 4. Consume the State in Components

Wrap your main application in the `StateProvider`. Now, any child component can tap into the global state using the `useContext` hook.

```javascript
import React, { useContext } from 'react';

const Counter = () => {
  const { state, dispatch } = useContext(StateContext);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
    </div>
  );
};

```

---

## Why this works so well

* **Prop Drilling is Dead:** You no longer need to pass data through five layers of components just to get it to a footer.
* **Predictable Updates:** All logic is centralized in the reducer, making it easier to debug than scattered `useState` calls.
* **Performance:** While not a "silver bullet" for performance (Context can trigger re-renders), it is highly efficient for UI state like themes, user authentication, or shopping carts.

### A Quick Pro-Tip

To keep your code clean, create a **custom hook** to consume the context. This prevents you from having to import both `useContext` and the `StateContext` object every single time:

```javascript
export const useGlobalState = () => useContext(StateContext);

```

---
