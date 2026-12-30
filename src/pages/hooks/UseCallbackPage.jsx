import { useState } from 'react';

export const UseCallbackPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>useCallback</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Caches a function reference so it stays the same across re-renders — pairs with React.memo.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is useCallback?</h2>
                    <p>
                        useCallback caches a FUNCTION REFERENCE so it stays the same object across re-renders.
                        Without it, every re-render creates a new function object — even if the code inside is identical.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Without useCallback — NEW function object every render`}<br />
                        {`const deleteUser = (id) => { ... }`}<br /><br />
                        {`// With useCallback — SAME function reference across renders`}<br />
                        {`const deleteUser = useCallback((id) => { ... }, []);`}
                    </code>

                    <h2>Why Does It Matter?</h2>
                    <p>
                        By itself, useCallback does nothing useful. It matters when paired with <strong>React.memo</strong>.
                        React.memo compares props — if a function reference changes (new object), it thinks props changed
                        and re-renders the child anyway.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Parent re-renders (e.g., user types in input)`}<br />
                        {`// Without useCallback:`}<br />
                        {`//   deleteUser = new function → React.memo sees "props changed" → child re-renders`}<br /><br />
                        {`// With useCallback:`}<br />
                        {`//   deleteUser = same reference → React.memo sees "props same" → child skips render`}
                    </code>

                    <h2>Dependency Array</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Dependencies</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Meaning</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>[]</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Function never changes — safe when using <code>prev =&gt;</code> inside setter</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>[filterValue]</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Function recreated when filterValue changes</td>
                            </tr>
                        </tbody>
                    </table>
                    <p><strong>Key insight:</strong> <code>setUsers(prev =&gt; ...)</code> doesn't need <code>users</code> in dependencies because React provides the latest state through <code>prev</code>.</p>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "useCallback caches a function reference so it stays the same across re-renders.
                        I use it when passing functions as props to React.memo wrapped children — without useCallback,
                        every render creates a new function object, and React.memo thinks props changed and re-renders anyway.
                        With useCallback, the reference stays stable, so React.memo can correctly skip re-renders.
                        I use the functional updater (prev =&gt;) inside setters so I don't need the state variable in dependencies."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>useCallback in UserManagementApp</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        One useCallback in the app — wrapping deleteUser.
                    </p>

                    <h3>deleteUser with useCallback (lines 89-91)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const deleteUser = useCallback((id) => {`}<br />
                        {`    setUsers((prev) => prev.filter((item) => id !== item.id));`}<br />
                        {`}, []);`}
                    </code>

                    <h3>Why useCallback here?</h3>
                    <p>Because <code>deleteUser</code> is passed as a prop to <code>UsersList</code>:</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`<UsersList users={users} onDelete={deleteUser} />  // line 255`}
                    </code>
                    <p><code>UsersList</code> is wrapped with <code>React.memo</code>. If <code>deleteUser</code> was a regular function, every parent re-render (typing in input) would create a new function → React.memo sees "props changed" → UsersList re-renders unnecessarily.</p>

                    <h3>Why empty <code>[]</code> dependencies?</h3>
                    <p>
                        The function uses <code>setUsers(prev =&gt; ...)</code>. React provides the latest <code>users</code> array
                        through <code>prev</code>, so no outside variables needed. Empty deps → function reference never changes.
                    </p>

                    <h3>Compare: addNewUser is NOT wrapped</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const addNewUser = () => { ... }  // regular function, no useCallback`}
                    </code>
                    <p><strong>Why not?</strong> <code>addNewUser</code> is NOT passed to any child component. It's used directly via <code>onClick=&#123;addNewUser&#125;</code>. No React.memo child = no benefit from useCallback.</p>

                    <h3>Summary</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>useCallback + React.memo = a pair</strong> — one is useless without the other</li>
                        <li><strong>Wrap functions passed as props</strong> to memoized children</li>
                        <li><strong>Don't wrap everything</strong> — only functions that go to React.memo children</li>
                        <li><strong>Use <code>prev =&gt;</code></strong> to avoid putting state in dependency array</li>
                    </ul>
                </div>
            }
        </div>
    )
}
