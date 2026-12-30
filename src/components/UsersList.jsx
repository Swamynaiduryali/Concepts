import React, { useContext } from 'react';
import { ThemeContext } from '../ThemeContext';

// =============================================
// CONCEPT 4: React.memo
// =============================================
// WHAT: Wraps a component to skip re-rendering when its props haven't changed.
// WHY: When parent (App) re-renders (e.g., typing in name input), ALL children re-render by default.
//      React.memo prevents this — it compares previous props with new props.
//      If props are the same -> skip re-render. If props changed -> re-render.
// WORKS WITH useCallback: Functions are objects. Every render creates a new function object.
//   React.memo sees new function reference = "props changed" = re-renders anyway.
//   useCallback keeps the function reference stable, so React.memo's comparison works.
// WHEN TO USE: Child components that are expensive to render, or parent re-renders frequently.
// WHEN NOT TO USE: Simple/small components — the prop comparison costs more than just re-rendering.
export const UsersList = React.memo(({ users, onDelete }) => {

    // =============================================
    // CONCEPT 7: useContext (Step 3 of 3 - Consume)
    // =============================================
    // WHAT: Reads the value from the nearest ThemeContext.Provider above in the tree.
    // WHY: App has the theme state but doesn't pass it as a prop to UsersList.
    //      UsersList reaches directly into context to get the theme.
    //      No prop drilling — no middleman components needed.
    // HOW: 1) createContext() in ThemeContext.jsx
    //      2) <ThemeContext.Provider value={theme}> in App.jsx
    //      3) useContext(ThemeContext) here — grabs the value directly
    const theme = useContext(ThemeContext);

    console.log("UserLists rendered");

    return (
        <div>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {
                    // ARROW FUNCTION RETURN RULES:
                    // () => expression        — implicit return (no {} needed)
                    // () => { return value }   — explicit return (must write 'return' with {})
                    // () => { value }          — returns undefined! (missing 'return')
                    // () => ({ key: val })     — implicit return of object (wrap in () because {} is ambiguous)
                    users.map((item) => {
                        return (
                            <li key={item.id} style={{ padding: '8px 12px', borderBottom: theme === "dark" ? '1px solid #555' : '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: theme === "dark" ? "#fff" : "#000" }}>
                                <span>{item.name} - {item.email} - {item.role}</span>
                                {/* onClick={() => onDelete(item.id)} — has argument, so wrap in arrow function.
                                    onClick={onDelete(item.id)} would call immediately on render (WRONG). */}
                                <button
                                    type="button"
                                    onClick={() => onDelete(item.id)}
                                    style={{ padding: '4px 12px', cursor: 'pointer', color: 'red', border: '1px solid red', background: theme === "dark" ? "#333" : "white", borderRadius: 4 }}
                                >
                                    Delete
                                </button>
                            </li>
                        )
                    })
                }
                {users.length === 0 && <li style={{ color: '#999', padding: 8 }}>No users added yet.</li>}
            </ul>
        </div>
    )
})
