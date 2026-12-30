import { useState } from 'react';

export const UseContextPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>useContext</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Share data across components without passing props through every level — eliminates prop drilling.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is useContext?</h2>
                    <p>
                        useContext lets any component access shared data directly — without passing it as props
                        through every component in between. It solves the "prop drilling" problem.
                    </p>

                    <h2>What is Prop Drilling?</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// WITHOUT context — prop drilling:`}<br />
                        {`<App theme="dark">`}<br />
                        {`  <Layout theme="dark">`}<br />
                        {`    <Sidebar theme="dark">`}<br />
                        {`      <Button theme="dark" />  ← needs theme, but Layout/Sidebar don't`}<br />
                        {`    </Sidebar>`}<br />
                        {`  </Layout>`}<br />
                        {`</App>`}<br /><br />
                        {`// WITH context — direct access:`}<br />
                        {`<App>  ← Provider wraps here`}<br />
                        {`  <Layout>`}<br />
                        {`    <Sidebar>`}<br />
                        {`      <Button />  ← useContext(ThemeContext) grabs theme directly`}<br />
                        {`    </Sidebar>`}<br />
                        {`  </Layout>`}<br />
                        {`</App>`}
                    </code>

                    <h2>Three Steps</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Step</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>What</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Where</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>1. Create</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>createContext("default")</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Separate file (ThemeContext.jsx)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>2. Provide</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>&lt;Context.Provider value=&#123;data&#125;&gt;</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Parent component (wraps children)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>3. Consume</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>useContext(Context)</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Any child component</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>vs Redux</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>useContext</strong> — built-in React, good for simple shared state (theme, auth, language)</li>
                        <li><strong>Redux</strong> — external library, for complex state with actions, reducers, middleware, devtools</li>
                    </ul>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "useContext lets components access shared data without prop drilling. I use it in three steps:
                        createContext in a separate file, wrap the app with Provider and pass the value, then any child
                        calls useContext to grab the data directly. When the Provider's value changes, all consumers
                        re-render with the new value. I use it for things like theme, auth state, or language — anything
                        many components need. For complex state management with actions and reducers, I'd use Redux instead."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>useContext in UserManagementApp</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        Theme toggle using context — spread across 3 files.
                    </p>

                    <h3>Step 1: Create — ThemeContext.jsx (line 17)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`import { createContext } from 'react';`}<br />
                        {`export const ThemeContext = createContext("light");`}
                    </code>
                    <p>Creates the context channel with "light" as default value. Exported so other files can import it.</p>

                    <h3>Step 2: Provide — UserManagementApp.jsx (line 168)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const [theme, setTheme] = useState("light");  // line 27`}<br /><br />
                        {`<ThemeContext.Provider value={theme}>  // line 168`}<br />
                        {`    <div> ... entire app content ... </div>`}<br />
                        {`    <UsersList users={users} onDelete={deleteUser} />  // child can access theme`}<br />
                        {`</ThemeContext.Provider>`}
                    </code>
                    <p>Provider wraps everything. <code>value=&#123;theme&#125;</code> makes the current theme available to ALL children below. When <code>setTheme</code> toggles the value, all consumers re-render.</p>

                    <h3>Step 3: Consume — UsersList.jsx (line 28)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`import { ThemeContext } from '../ThemeContext';`}<br /><br />
                        {`const theme = useContext(ThemeContext);  // grabs "light" or "dark"`}<br /><br />
                        {`// Used for styling:`}<br />
                        {`style={{ color: theme === "dark" ? "#fff" : "#000" }}`}
                    </code>
                    <p><strong>No prop drilling!</strong> Look at line 255 in UserManagementApp: <code>&lt;UsersList users=&#123;users&#125; onDelete=&#123;deleteUser&#125; /&gt;</code> — theme is NOT passed as a prop. UsersList grabs it directly from context.</p>

                    <h3>Theme Toggle (lines 115-117)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const changeTheme = () => {`}<br />
                        {`    setTheme((prev) => prev === "light" ? "dark" : "light");`}<br />
                        {`}`}<br /><br />
                        {`<button onClick={changeTheme}>`}<br />
                        {`    {theme === "light" ? "Switch to Dark" : "Switch to Light"}`}<br />
                        {`</button>`}
                    </code>
                    <p>When button is clicked → <code>setTheme</code> toggles → Provider's value changes → UsersList (consumer) re-renders with new theme → colors update.</p>

                    <h3>Summary</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>3 files, 3 steps</strong> — ThemeContext.jsx (create), UserManagementApp.jsx (provide), UsersList.jsx (consume)</li>
                        <li><strong>No theme prop passed</strong> — child grabs it directly via useContext</li>
                        <li><strong>Provider value changes → all consumers re-render</strong></li>
                        <li><strong>Common use cases</strong> — theme, auth/user data, language/i18n</li>
                    </ul>
                </div>
            }
        </div>
    )
}
