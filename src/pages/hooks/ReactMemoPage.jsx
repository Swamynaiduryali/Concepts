import { useState } from 'react';

export const ReactMemoPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>React.memo</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Wraps a component to skip re-rendering when its props haven't changed.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is React.memo?</h2>
                    <p>
                        React.memo is a Higher-Order Component (HOC) that wraps a component and adds prop comparison.
                        Before re-rendering, it checks: "did the props change?" If not, it skips the re-render entirely.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Without React.memo — re-renders every time parent renders`}<br />
                        {`export const UsersList = ({ users, onDelete }) => { ... }`}<br /><br />
                        {`// With React.memo — only re-renders when users or onDelete actually change`}<br />
                        {`export const UsersList = React.memo(({ users, onDelete }) => { ... })`}
                    </code>

                    <h2>The Problem It Solves</h2>
                    <p>
                        When a parent component re-renders (e.g., user types in an input → state changes → re-render),
                        ALL child components re-render by default — even if their props didn't change.
                        React.memo prevents this wasted work.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// User types "a" in name input`}<br />
                        {`// → setName("a") → parent re-renders`}<br />
                        {`// → WITHOUT React.memo: UsersList re-renders (users didn't change!)`}<br />
                        {`// → WITH React.memo: UsersList skips render (props are same)`}
                    </code>

                    <h2>The Function Trap</h2>
                    <p>
                        Functions are objects. Every render creates a new function object. React.memo compares by reference.
                        New function reference = "props changed" = re-render anyway. That's why <strong>useCallback</strong> is needed
                        for function props.
                    </p>

                    <h2>When to Use</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Use:</strong> Child components that are expensive to render, or parent re-renders frequently</li>
                        <li><strong>Don't use:</strong> Simple/small components — the prop comparison overhead costs more than just re-rendering</li>
                        <li><strong>Always pair with useCallback</strong> for function props</li>
                    </ul>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "React.memo wraps a component and compares its props before re-rendering. If props haven't changed,
                        it skips the re-render. I use it on child components that are expensive to render or when the parent
                        re-renders frequently. I always pair it with useCallback for function props — because without
                        useCallback, every render creates a new function object, and React.memo thinks props changed
                        and re-renders anyway."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>React.memo in UserManagementApp</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        UsersList component is wrapped with React.memo — lives in <strong>UsersList.jsx</strong>
                    </p>

                    <h3>The Wrapped Component (UsersList.jsx line 16)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`export const UsersList = React.memo(({ users, onDelete }) => {`}<br />
                        {`    console.log("UserLists rendered");`}<br />
                        {`    return (`}<br />
                        {`        <ul> ... users.map() ... </ul>`}<br />
                        {`    )`}<br />
                        {`})`}
                    </code>
                    <p>The <code>console.log("UserLists rendered")</code> proves it works — open the console and type in the name input. Without React.memo, you'd see "UserLists rendered" on every keystroke. With it, the log only appears when <code>users</code> or <code>onDelete</code> actually change.</p>

                    <h3>How It's Used in the Parent (line 255)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`<UsersList users={users} onDelete={deleteUser} />`}
                    </code>
                    <p>Two props are passed:</p>
                    <ul style={{ lineHeight: 2 }}>
                        <li><code>users</code> — the array. Changes when add/delete happens. React.memo detects this → re-renders.</li>
                        <li><code>onDelete</code> = <code>deleteUser</code> — wrapped with <code>useCallback</code> so the reference stays the same. React.memo sees "same prop" → skips re-render.</li>
                    </ul>

                    <h3>The Flow When User Types in Name Input</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Step</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>What Happens</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>1</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>User types "a" → <code>setName("a")</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>2</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Parent (UserManagementApp) re-renders</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>3</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>React.memo checks UsersList props: users same? Yes. onDelete same? Yes (useCallback).</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>4</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>UsersList skips re-render. No "UserLists rendered" in console.</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3>Summary</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>React.memo wraps the component definition</strong> — not the JSX usage</li>
                        <li><strong>Compares props by reference</strong> — new object/array/function = "changed"</li>
                        <li><strong>Pairs with useCallback</strong> — keeps function props stable</li>
                        <li><strong>console.log inside the component</strong> — proves when re-render happens</li>
                    </ul>
                </div>
            }
        </div>
    )
}
