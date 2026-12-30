import { useState } from 'react';

export const UseStatePage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>useState</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                The most fundamental React hook — stores values that are displayed on screen.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is useState?</h2>
                    <p>
                        useState lets a component "remember" values between re-renders. It returns an array
                        with two items: the current value and a setter function to update it.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const [name, setName] = useState("");`}<br />
                        {`// name = current value ("" initially)`}<br />
                        {`// setName = function to update it`}<br />
                        {`// useState("") = initial value`}
                    </code>

                    <h2>Why do we need it?</h2>
                    <p>
                        A normal variable resets to its initial value on every re-render. useState preserves
                        the value across re-renders. And when you call the setter (setName), React knows
                        to re-render the component so the UI shows the updated value.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// WRONG — this resets to 0 on every render`}<br />
                        {`let count = 0;`}<br />
                        {`count = count + 1; // UI won't update`}<br /><br />
                        {`// RIGHT — persists across renders, UI updates`}<br />
                        {`const [count, setCount] = useState(0);`}<br />
                        {`setCount(count + 1); // triggers re-render`}
                    </code>

                    <h2>Key Rules</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Never mutate state directly</strong> — users.push() is WRONG. Always use the setter with a new array/object.</li>
                        <li><strong>Functional updater for previous value</strong> — use <code>setState(prev =&gt; newValue)</code> when new value depends on old value.</li>
                        <li><strong>Setter creates a new reference</strong> — new array/object = React detects change = re-render.</li>
                    </ul>

                    <h2>Controlled Components</h2>
                    <p>
                        An input whose value is tied to state. React controls what the input shows.
                        Two things are needed: <code>value=&#123;name&#125;</code> (state controls display)
                        and <code>onChange</code> (updates state on typing).
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`<input value={name} onChange={(e) => setName(e.target.value)} />`}
                    </code>
                    <p>
                        Without onChange, the input is frozen — you can't type because state never updates.
                        Without value, React doesn't control the input — the DOM handles it (uncontrolled).
                    </p>

                    <h2>Immutable State Updates</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Action</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Pattern</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Add to array</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>setUsers(prev =&gt; [...prev, newItem])</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Delete from array</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>setUsers(prev =&gt; prev.filter(item =&gt; item.id !== id))</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Toggle boolean</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>setIsShown(prev =&gt; !prev)</code></td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "useState is a React hook that lets components store and update values that are displayed on screen.
                        It returns the current value and a setter function. When the setter is called, React re-renders
                        the component with the new value. I use the functional updater form (prev =&gt; newValue) when the
                        new state depends on the previous state, and I always create new arrays/objects instead of
                        mutating — because React detects changes by comparing references."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>useState in UserManagementApp</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        How useState is used in our working app — <strong>UserManagementApp.jsx lines 21-27</strong>
                    </p>

                    <h3>1. State Declarations (lines 21-27)</h3>
                    <p>7 pieces of state — each one is shown on screen:</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const [users, setUsers] = useState([]);        // array of user objects`}<br />
                        {`const [name, setName] = useState("");           // form input - name`}<br />
                        {`const [email, setEmail] = useState("");         // form input - email`}<br />
                        {`const [role, setRole] = useState("");           // form select - role`}<br />
                        {`const [isShown, setIsShown] = useState(true);   // toggle form visibility`}<br />
                        {`const [isLoading, setIsLoading] = useState(true); // loading state for API`}<br />
                        {`const [theme, setTheme] = useState("light");    // theme for useContext`}
                    </code>

                    <h3>2. Add User — Immutable Array Update (lines 52-64)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const addNewUser = () => {`}<br />
                        {`    if (name !== "" && email !== "" && role !== "") {`}<br />
                        {`        setUsers((prev) => {`}<br />
                        {`            return [...prev, { id: Date.now(), name, email, role }]`}<br />
                        {`        });`}<br />
                        {`    }`}<br />
                        {`}`}
                    </code>
                    <p><strong>Spread operator <code>[...prev, newItem]</code></strong> — creates a NEW array with all old items + the new one. React detects the new reference and re-renders.</p>

                    <h3>3. Controlled Components (lines 196-204)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`<input`}<br />
                        {`    value={name}                              // state controls display`}<br />
                        {`    onChange={(e) => setName(e.target.value)}  // typing updates state`}<br />
                        {`/>`}
                    </code>
                    <p>Every input in the form follows this pattern. React controls the input — not the DOM.</p>

                    <h3>4. Toggle Visibility (line 182)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`onClick={() => setIsShown((prev) => !prev)}`}
                    </code>
                    <p>Flips boolean. JSX uses <code>&#123;isShown && &lt;form&gt;&#125;</code> — form only exists in DOM when true.</p>

                    <h3>5. Theme Toggle (lines 115-117)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const changeTheme = () => {`}<br />
                        {`    setTheme((prev) => prev === "light" ? "dark" : "light");`}<br />
                        {`}`}
                    </code>
                    <p>Ternary inside functional updater — toggles between "light" and "dark".</p>

                    <h3>Summary: useState Patterns in the App</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Controlled components</strong> — name, email, role inputs</li>
                        <li><strong>Functional updater (prev =&gt;)</strong> — add user, toggle form, toggle theme</li>
                        <li><strong>Immutable array update</strong> — spread for add, filter for delete</li>
                        <li><strong>Conditional rendering</strong> — <code>isShown &&</code> for form, <code>isLoading ?</code> for loading</li>
                        <li><strong>Multiple state variables</strong> — each piece of UI data gets its own useState</li>
                    </ul>
                </div>
            }
        </div>
    )
}
