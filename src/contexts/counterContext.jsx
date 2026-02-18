import React, { createContext, useContext, useReducer } from 'react';
import { reducer, initialState } from '../reducers/counterReducer';

const GlobalStateContext = createContext();

export const StateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <GlobalStateContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

// Custom hook for easy access
export const useGlobalState = () => useContext(GlobalStateContext);