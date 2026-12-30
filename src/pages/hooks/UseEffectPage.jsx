import { useState } from 'react';

export const UseEffectPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>useEffect</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Runs code AFTER the component renders — for side effects like API calls, timers, subscriptions.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is useEffect?</h2>
                    <p>
                        useEffect lets you perform side effects in function components. A "side effect" is anything
                        that happens outside of rendering — fetching data, setting up timers, subscribing to events,
                        directly changing the DOM.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`useEffect(() => {`}<br />
                        {`    // side effect code runs AFTER render`}<br />
                        {`    return () => { /* cleanup code */ };`}<br />
                        {`}, [dependencies]);`}
                    </code>

                    <h2>When Does It Run?</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Dependency Array</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Runs When</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>[]</code> empty</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Once on mount (component first appears)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>[users]</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>On mount + every time <code>users</code> changes</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>No array at all</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>On EVERY render (rarely wanted)</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Cleanup Function</h2>
                    <p>
                        Return a function from useEffect. React calls it when the component unmounts
                        or before re-running the effect.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// CORRECT — returns a function that clears the timer`}<br />
                        {`return () => clearTimeout(timer);`}<br /><br />
                        {`// WRONG — calls clearTimeout immediately, returns undefined`}<br />
                        {`return clearTimeout(timer);`}
                    </code>

                    <h2>Async in useEffect</h2>
                    <p>
                        You can't make the useEffect callback itself async. Instead, define an async function
                        inside and call it:
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`useEffect(() => {`}<br />
                        {`    const fetchData = async () => {`}<br />
                        {`        const response = await fetch(url);`}<br />
                        {`        const data = await response.json();`}<br />
                        {`        setUsers(data);`}<br />
                        {`    };`}<br />
                        {`    fetchData();`}<br />
                        {`}, []);`}
                    </code>

                    <h2>Common Pitfall: Infinite Loop</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// INFINITE LOOP — never do this!`}<br />
                        {`useEffect(() => {`}<br />
                        {`    setUsers([...users, newUser]);  // changes users`}<br />
                        {`}, [users]);  // watches users — triggers again!`}
                    </code>

                    <h2>Key Rules</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Runs AFTER render</strong> — the UI is on screen first, then the effect runs</li>
                        <li><strong>Don't forget cleanup</strong> — timers, subscriptions, event listeners need to be cancelled/removed</li>
                        <li><strong>Cleanup returns a function</strong> — <code>return () =&gt; ...</code> not <code>return something()</code></li>
                        <li><strong>Empty <code>[]</code> = run once</strong> — most common for data fetching</li>
                        <li><strong>Never set state X inside effect watching [X]</strong> — infinite loop</li>
                    </ul>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "useEffect is a React hook that runs side effects after the component renders — things like
                        API calls, timers, and subscriptions. It takes a callback and a dependency array. Empty array
                        means run once on mount. I always return a cleanup function to cancel timers or unsubscribe
                        when the component unmounts. I never make the callback async directly — instead I define an
                        async function inside and call it. And I never set state X inside an effect that depends on [X]
                        because that creates an infinite loop."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>useEffect in UserManagementApp</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        Two useEffects in the app — one for data loading, one for DOM focus.
                    </p>

                    <h3>1. Data Loading — Simulating API Call (lines 139-145)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`useEffect(() => {`}<br />
                        {`    const timer = setTimeout(() => {`}<br />
                        {`        setUsers(mockUsers);     // simulates API response`}<br />
                        {`        setIsLoading(false);     // stop showing "Loading..."`}<br />
                        {`    }, 2000);`}<br />
                        {`    return () => clearTimeout(timer);  // cleanup`}<br />
                        {`}, []);  // [] = run once on mount`}
                    </code>
                    <p><strong>What happens:</strong> Component mounts → UI shows "Loading..." → after 2 seconds, mockUsers loads into state → isLoading becomes false → UI shows the user list.</p>
                    <p><strong>Why <code>[]</code>?</strong> We want to fetch data ONCE when the page loads. Not on every re-render.</p>
                    <p><strong>Why cleanup?</strong> If user navigates away before 2 seconds, the timer still fires and tries to call setUsers on an unmounted component. <code>return () =&gt; clearTimeout(timer)</code> cancels the timer.</p>
                    <p><strong>Key pattern:</strong> Store the timer in a variable (<code>const timer = setTimeout(...)</code>) so cleanup can reference it.</p>

                    <h3>2. Auto-Focus Input — DOM + useEffect (lines 154-158)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`useEffect(() => {`}<br />
                        {`    if (inputNameElement.current) {`}<br />
                        {`        inputNameElement.current.focus();`}<br />
                        {`    }`}<br />
                        {`}, [isShown]);`}
                    </code>
                    <p><strong>What happens:</strong> Every time <code>isShown</code> changes (form toggles), if the input exists in DOM, focus it automatically.</p>
                    <p><strong>Why <code>[isShown]</code>?</strong> We want this to re-run when form visibility changes — so when the form appears, the cursor is in the name input.</p>
                    <p><strong>Safety check:</strong> <code>if (inputNameElement.current)</code> prevents crash when form is hidden (input doesn't exist in DOM).</p>
                    <p><strong>Works with useRef:</strong> <code>inputNameElement</code> is a ref that holds the real DOM element. useEffect calls <code>.focus()</code> on it after render.</p>

                    <h3>3. Loading State Pattern (lines 246-257)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`{isLoading ? <h1>Loading...</h1> : <div>...user list...</div>}`}
                    </code>
                    <p>Ternary conditional rendering — show loading UI while data fetches, then swap to actual content.</p>

                    <h3>Summary: useEffect Patterns in the App</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Data fetching on mount</strong> — <code>[]</code> empty deps, setTimeout simulating API</li>
                        <li><strong>Cleanup function</strong> — <code>return () =&gt; clearTimeout(timer)</code></li>
                        <li><strong>Watching a dependency</strong> — <code>[isShown]</code> re-runs when form toggles</li>
                        <li><strong>Safety check</strong> — <code>if (ref.current)</code> before accessing DOM</li>
                        <li><strong>setState inside useEffect</strong> — fine for loading (runs once), never for state that's in its own deps</li>
                    </ul>
                </div>
            }
        </div>
    )
}
