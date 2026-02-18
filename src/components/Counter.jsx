import { useGlobalState } from '../contexts/counterContext';

const Counter = () => {
  const { state, dispatch } = useGlobalState();

  const handleIncrement=()=>{
    dispatch({ type: 'INCREMENT' })
  }
  const handleDecrement=()=>{
    dispatch({ type: 'DECREMENT' })
  }
  const handleReset=()=>{
    dispatch({ type: 'RESET' })
  }

  return (
    <div>
      <h2>Count: {state.count}</h2>
      <button onClick={handleDecrement}>
        -
      </button>
      <button onClick={handleReset}>
        0
      </button>
       <button onClick={handleIncrement}>
        +
      </button>
    </div>
  );
};

export default Counter;