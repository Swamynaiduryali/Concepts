import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { mockUsers } from '../mockData.js';
import { UsersList } from '../components/UsersList.jsx'
import { ThemeContext } from '../ThemeContext.jsx';

function UserManagementApp() {

  // =============================================
  // CONCEPT 1: useState
  // =============================================
  // WHAT: Stores values that are displayed on screen. Returns [value, setterFunction].
  // WHY: When state changes via setter, React re-renders the component to update the UI.
  //      Without useState, changing a variable won't update the screen.
  // HOW: const [value, setValue] = useState(initialValue)
  // RULES:
  //   - Never mutate state directly (users.push() is WRONG). Always use the setter.
  //   - For updates based on previous value, use functional form: setValue(prev => newValue)
  //   - Setter creates a NEW reference (new array/object), which triggers re-render.
  // CONTROLLED COMPONENTS: input's value is tied to state + onChange updates state.
  //   This means React controls the input, not the DOM. (value={name} + onChange={e => setName(e.target.value)})
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [isShown, setIsShown] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState("light");

  // =============================================
  // CONCEPT 3: useRef (Use 2 - Silent value storage)
  // =============================================
  // WHAT: Stores a value in { current: value } that persists across renders.
  // WHY: Unlike useState, changing ref.current does NOT trigger a re-render.
  //      Use it for values that don't need to show on screen.
  // USE CASES:
  //   1. DOM access — get real DOM element for .focus(), .click(), .scrollIntoView()
  //      React's Virtual DOM can't do these — you need the actual DOM element.
  //   2. Silent storage — timer IDs, counters, previous values, flags (like didMountRef)
  //      Anything that needs to persist but doesn't affect what's shown on screen.
  // vs useState: useState re-renders on change, useRef does NOT.
  //   If the value is shown on screen -> useState
  //   If the value is NOT shown on screen -> useRef
  const inputNameElement = useRef(null);       // Use 1: Will hold the real DOM <input> element
  const getUsersSessionAdd = useRef(0);        // Use 2: Counter — not shown on screen, no re-render needed

  // =============================================
  // CONCEPT 1 (continued): Immutable state updates
  // =============================================
  // Adding: spread previous array + new item -> [...prev, newItem]
  // Deleting: .filter() returns a NEW array without the deleted item
  // These create new references, which React detects as "state changed" -> re-render.
  const addNewUser = () => {
    if (name !== "" && email !== "" && role !== "") {
      setUsers((prev) => {
        return [
          ...prev,
          {
            id: Date.now(),
            name: name,
            email: email,
            role: role
          }
        ]
      });
      // CONCEPT 3: useRef — update counter silently, no re-render, just console log
      getUsersSessionAdd.current++;
      console.log("Users added in this session:", getUsersSessionAdd.current);
    }
    else {
      console.log("Please fill the fields")
    }
  }

  // =============================================
  // CONCEPT 5: useCallback
  // =============================================
  // WHAT: Caches a FUNCTION REFERENCE so it stays the same across re-renders.
  // WHY: Without useCallback, every re-render creates a NEW function object.
  //      React.memo compares props — if function reference changes, it thinks props changed
  //      and re-renders the child anyway, defeating the purpose of React.memo.
  // HOW: useCallback(fn, [dependencies]) — returns the same fn reference until deps change.
  // WORKS WITH: React.memo (they are a pair)
  //   - React.memo = checks if props changed, skips re-render if same
  //   - useCallback = keeps function references stable so React.memo's check works
  // DEPENDENCY []: Empty = function never changes. If it used a variable from outside
  //   (like a filter value), that variable would go in the dependency array.
  // NOTE: setUsers with functional form (prev => ...) doesn't need 'users' in dependencies
  //   because React provides the latest state via 'prev'.
  const deleteUser = useCallback((id) => {
    setUsers((prev) => prev.filter((item) => id !== item.id));
  }, []);

  // =============================================
  // CONCEPT 6: useMemo
  // =============================================
  // WHAT: Caches a COMPUTED VALUE. The function runs and returns a result — that result is cached.
  // WHY: Without useMemo, this .filter().length runs on EVERY re-render.
  //      Typing in name input -> re-render -> filters all users again even though users didn't change.
  //      With 10,000 users, that's wasted computation.
  // HOW: useMemo(() => expensiveCalculation, [dependencies])
  //   - Dependencies changed -> recalculate and cache new result
  //   - Dependencies same -> return cached result, skip calculation
  // vs useCallback:
  //   - useCallback caches the FUNCTION itself (returns the function)
  //   - useMemo caches the RETURN VALUE of the function (returns the result)
  // WHEN TO USE: Heavy computations, filtering/sorting large arrays, derived data.
  // WHEN NOT TO USE: Simple calculations — the overhead of memoization costs more than just recalculating.
  // RUNS DURING RENDER: Unlike useEffect (which runs after paint), useMemo runs during render
  //   so the value is immediately available for JSX.
  const adminCount = useMemo(() => {
    console.log("Counting admins.........")
    return users.filter((item) => item.role === "Admin").length;
  }, [users])

  const changeTheme = () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  }

  // =============================================
  // CONCEPT 2: useEffect (Use 1 - Data fetching / Side effects)
  // =============================================
  // WHAT: Runs code AFTER the component renders (after paint to screen).
  // WHY: Side effects like API calls, timers, subscriptions should not run during rendering.
  //      They should run after the UI is on screen.
  // HOW: useEffect(callback, dependencyArray)
  //   - [] empty deps = runs ONCE on mount (like componentDidMount)
  //   - [users] = runs on mount + every time 'users' changes
  //   - no array = runs on EVERY render (rarely wanted)
  // CLEANUP: Return a function from useEffect. React calls it when:
  //   - Component unmounts (removed from screen)
  //   - Before re-running the effect (if deps changed)
  //   Must return a FUNCTION, not call it: return () => clearTimeout(timer) (correct)
  //   NOT: return clearTimeout(timer) (this calls immediately and returns undefined)
  // ASYNC: Can't make useEffect callback async directly.
  //   Instead, define an async function inside and call it:
  //   useEffect(() => { const fetchData = async () => { ... }; fetchData(); }, [])
  // PATTERN: setState inside useEffect is fine for data loading (runs once).
  //   But NEVER setState(X) inside useEffect that depends on [X] — that's an infinite loop.
  useEffect(() => {
    const timer = setTimeout(() => {
      setUsers(mockUsers);     // Simulates API response — in real app: const data = await fetch(url)
      setIsLoading(false)
    }, 2000);
    return () => clearTimeout(timer);  // Cleanup: cancel timer if component unmounts before 2 seconds
  }, []);  // [] = run once on mount

  // =============================================
  // CONCEPT 3: useRef (Use 1 - DOM access) + CONCEPT 2: useEffect
  // =============================================
  // ref={inputNameElement} on the <input> tells React: put the real DOM element into inputNameElement.current
  // Then we can call .focus() on it — something React's Virtual DOM cannot do.
  // Safety check: if(ref.current) prevents crash when form is hidden (input doesn't exist in DOM).
  // Dependency [isShown]: re-runs when form visibility changes, so input focuses when form appears.
  useEffect(() => {
    if (inputNameElement.current) {
      inputNameElement.current.focus();
    }
  }, [isShown]);


  return (
    // =============================================
    // CONCEPT 7: useContext (Step 2 of 3 - Provide)
    // =============================================
    // Provider wraps the component tree and makes 'theme' available to ANY child below.
    // No need to pass theme as a prop to UsersList — it grabs it directly via useContext.
    // When 'value' changes (theme toggles), all consumers (useContext) re-render with new value.
    <ThemeContext.Provider value={theme}>
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'sans-serif', background: theme === "dark" ? "#222" : "#fff", color: theme === "dark" ? "#fff" : "#000", padding: 20, borderRadius: 8, transition: 'all 0.3s' }}>
      <button onClick={changeTheme} style={{ padding: '8px 16px', cursor: 'pointer', marginBottom: 16 }}>
        {theme === "light" ? "Switch to Dark" : "Switch to Light"}
      </button>
      <h1>User Management</h1>

      {/* onClick PATTERNS:
          onClick={changeTheme}           — no args, pass reference directly. React calls it on click.
          onClick={() => deleteUser(id)}  — has args, wrap in arrow function to pass the argument.
          onClick={changeTheme()}         — WRONG: calls immediately on render, not on click!
          Rule: () after function name = "run now". Without () = "just hold the reference". */}
      <button
        type="button"
        onClick={() => setIsShown((prev) => !prev)}
        style={{ padding: '8px 16px', marginBottom: 16, cursor: 'pointer' }}
      >
        {isShown ? 'Hide Form' : 'Show Form'}
      </button>

      {/* CONDITIONAL RENDERING: {isShown && <form>} — if isShown is true, render the form.
          If false, React skips it entirely — the form DOM elements don't exist. */}
      {isShown &&
        <form style={{ border: theme === "dark" ? '1px solid #555' : '1px solid #ccc', padding: 16, borderRadius: 8, marginBottom: 16 }}>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: 4 }}>Name:</label>
            {/* CONCEPT 1: Controlled component — value={name} + onChange={e => setName(e.target.value)}
                CONCEPT 3: ref={inputNameElement} — attaches real DOM element to the ref for .focus() */}
            <input
              id="name"
              placeholder="Please type your name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              ref={inputNameElement}
              style={{ padding: 6, width: '100%', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: 4 }}>Email:</label>
            <input
              id="email"
              placeholder="Please provide a valid email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: 6, width: '100%', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="role" style={{ display: 'block', marginBottom: 4 }}>Role:</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ padding: 6, width: '100%', boxSizing: 'border-box' }}
            >
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          {/* onClick={addNewUser} — no args needed, pass reference directly */}
          <button
            type="button"
            onClick={addNewUser}
            style={{ padding: '8px 24px', cursor: 'pointer' }}
          >
            Submit
          </button>
        </form>
      }

      <h3>Users list ({users.length})</h3>
      {/* TERNARY for conditional rendering: condition ? showIfTrue : showIfFalse */}
      {
        isLoading ? <>
          <h1>Loading......</h1>
        </> :
          <div>
            {/* CONCEPT 6: useMemo — adminCount is cached, only recalculates when users changes */}
            <h4>Admins: {adminCount}</h4>
            {/* CONCEPT 4: React.memo — UsersList only re-renders when users or onDelete props change.
                CONCEPT 5: useCallback — deleteUser reference stays stable, so React.memo works.
                CONCEPT 7: useContext — UsersList gets theme directly from context, NOT passed as prop here. */}
            <UsersList users={users} onDelete={deleteUser} />
          </div>
      }
    </div>
    </ThemeContext.Provider>
  )
}

export default UserManagementApp
