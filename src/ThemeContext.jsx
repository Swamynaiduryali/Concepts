import { createContext } from 'react';

// =============================================
// CONCEPT 7: useContext (Step 1 of 3 - Create)
// =============================================
// WHAT: createContext creates a shared data "channel" that any component can access directly.
// WHY: Without context, to pass data from App -> deeply nested child, you must pass it through
//      every component in between as props — even if those middle components don't need it.
//      This is called "prop drilling" and it makes code messy and hard to maintain.
// HOW: Three steps to use context:
//   Step 1: createContext("default") — create the channel (this file)
//   Step 2: <ThemeContext.Provider value={theme}> — wrap your app, provide the data (in App.jsx)
//   Step 3: useContext(ThemeContext) — consume the data in any child (in UsersList.jsx)
// WHEN TO USE: Theme, auth/user data, language — anything many components need without prop drilling.
// vs REDUX: useContext is built-in React, good for simple shared state.
//           Redux is for complex state with actions, reducers, middleware, devtools.
export const ThemeContext = createContext("light");
