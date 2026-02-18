import { StateProvider } from './contexts/counterContext';
import Counter from './components/Counter';

function App() {
  return (
    <StateProvider>
      <div>
        <h1>useReducer + useContext</h1>
        <Counter />
      </div>
    </StateProvider>
  );
}

export default App;