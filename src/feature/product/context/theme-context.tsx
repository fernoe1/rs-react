import { createContext, useReducer, type ReactNode } from 'react';

type Theme = 'light' | 'dark';

const themeReducer = (state: Theme, action: { type: 'TOGGLE_THEME' }): Theme => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return state === 'light' ? 'dark' : 'light';
    default:
      return state;
  }
};

export const ThemeContext = createContext({
  theme: 'light' as Theme,
  toggleTheme: () => {},
});

export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
  const [theme, dispatch] = useReducer(themeReducer, 'light');

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};
