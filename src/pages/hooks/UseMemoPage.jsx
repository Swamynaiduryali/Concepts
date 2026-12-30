import { useState } from 'react';

export const UseMemoPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>useMemo</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Caches a computed VALUE — the function runs and the result is cached until dependencies change.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is useMemo?</h2>
                    <p>
                        useMemo caches the RETURN VALUE of a function. The function runs, returns a result, and that
                        result is cached. On next render, if dependencies haven't changed, it returns the cached result
                        without running the function again.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const adminCount = useMemo(() => {`}<br />
                        {`    return users.filter(u => u.role === "Admin").length;`}<br />
                        {`}, [users]);`}<br />
                        {`// adminCount = the cached number, not the function`}
                    </code>

                    <h2>useMemo vs useCallback</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}></th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useCallback</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useMemo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Caches</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>The function itself</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>The return value of the function</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Returns</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>A function reference</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>A computed value (number, string, array, etc.)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Use for</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Stable function props for React.memo</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Expensive calculations, filtered/sorted data</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Runs DURING Render</h2>
                    <p>
                        Unlike useEffect (runs AFTER render/paint), useMemo runs DURING render.
                        The value is immediately available in JSX — no waiting.
                    </p>

                    <h2>When to Use / Not Use</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Use:</strong> Heavy computations, filtering/sorting large arrays, derived data from state</li>
                        <li><strong>Don't use:</strong> Simple calculations — the memoization overhead costs more than just recalculating</li>
                    </ul>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "useMemo caches a computed value so expensive calculations don't re-run on every render.
                        It takes a function and a dependency array — if dependencies haven't changed, it returns the
                        cached result. Unlike useCallback which caches the function itself, useMemo caches the return value.
                        It runs during render (not after like useEffect), so the value is immediately available in JSX.
                        I use it for filtering large arrays or complex derived data."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>useMemo in UserManagementApp</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        One useMemo in the app — caching admin count.
                    </p>

                    <h3>Admin Count Calculation (lines 110-113)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const adminCount = useMemo(() => {`}<br />
                        {`    console.log("Counting admins.........");`}<br />
                        {`    return users.filter((item) => item.role === "Admin").length;`}<br />
                        {`}, [users]);`}
                    </code>

                    <h3>How It's Used in JSX (line 251)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`<h4>Admins: {adminCount}</h4>`}
                    </code>

                    <h3>Why useMemo here?</h3>
                    <p>Without useMemo, this <code>.filter().length</code> runs on EVERY re-render:</p>
                    <ul style={{ lineHeight: 2 }}>
                        <li>User types "a" in name input → <code>setName("a")</code> → parent re-renders → <code>users.filter().length</code> runs again even though <code>users</code> didn't change</li>
                        <li>With 10,000 users, that's wasted computation on every keystroke</li>
                    </ul>
                    <p>With useMemo + <code>[users]</code> dependency: the filter only runs when <code>users</code> array actually changes (add/delete). Typing in input → re-render → cached value returned instantly.</p>

                    <h3>Proving It Works</h3>
                    <p>The <code>console.log("Counting admins...")</code> shows when the calculation actually runs:</p>
                    <ul style={{ lineHeight: 2 }}>
                        <li>Open the app → "Counting admins..." appears (initial calculation)</li>
                        <li>mockUsers load after 2 seconds → "Counting admins..." appears (users changed)</li>
                        <li>Type in name input → NO "Counting admins..." (cached! users didn't change)</li>
                        <li>Add a new user → "Counting admins..." appears (users changed)</li>
                    </ul>

                    <h3>Summary</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Caches the computed number</strong> — not the filter function</li>
                        <li><strong><code>[users]</code> dependency</strong> — recalculates only when users array changes</li>
                        <li><strong>Runs during render</strong> — value available immediately for <code>&#123;adminCount&#125;</code></li>
                        <li><strong>console.log proves it</strong> — only logs when calculation actually runs</li>
                    </ul>
                </div>
            }
        </div>
    )
}
