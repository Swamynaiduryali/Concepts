import { useState } from 'react';

export const UseRefPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>useRef</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Holds a value that persists across renders WITHOUT triggering re-render — for DOM access and silent storage.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is useRef?</h2>
                    <p>
                        useRef creates a container <code>&#123; current: value &#125;</code> that persists across renders.
                        Unlike useState, changing <code>ref.current</code> does NOT trigger a re-render.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const myRef = useRef(null);`}<br />
                        {`// myRef = { current: null }`}<br />
                        {`// myRef.current = the stored value`}
                    </code>

                    <h2>Two Use Cases</h2>

                    <h3>Use Case 1: DOM Access</h3>
                    <p>
                        Get the REAL DOM element for operations React's Virtual DOM can't do — <code>.focus()</code>,
                        <code>.click()</code>, <code>.scrollIntoView()</code>, <code>.value</code> (for file inputs).
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const inputRef = useRef(null);`}<br />
                        {`// In JSX: <input ref={inputRef} />`}<br />
                        {`// Now inputRef.current = the real <input> DOM element`}<br />
                        {`inputRef.current.focus(); // focuses the input`}
                    </code>

                    <h3>Use Case 2: Silent Value Storage</h3>
                    <p>
                        Store values that persist but don't need to show on screen — timer IDs, counters,
                        previous values, flags. Changing them doesn't re-render.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const countRef = useRef(0);`}<br />
                        {`countRef.current++;  // updates silently, no re-render`}
                    </code>

                    <h2>useState vs useRef</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}></th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useState</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useRef</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Re-renders on change?</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Yes</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>No</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Persists across renders?</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Yes</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Yes</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Use when</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Value shown on screen</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Value NOT shown on screen</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "useRef stores a value in &#123;current&#125; that persists across renders without causing re-renders.
                        I use it for two things: (1) accessing real DOM elements for .focus(), .click(), .scrollIntoView()
                        — operations Virtual DOM can't do, and (2) silent storage for counters, timer IDs, or flags
                        that don't need to show on screen. The key difference from useState — if you change ref.current,
                        React does NOT re-render."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>useRef in UserManagementApp</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        Two refs in the app — one for DOM access, one for silent counting.
                    </p>

                    <h3>1. DOM Access — Auto-Focus Input (lines 43, 202)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Declaration (line 43)`}<br />
                        {`const inputNameElement = useRef(null);`}<br /><br />
                        {`// Attached to input (line 202)`}<br />
                        {`<input ref={inputNameElement} ... />`}<br /><br />
                        {`// Used in useEffect (lines 154-158)`}<br />
                        {`useEffect(() => {`}<br />
                        {`    if (inputNameElement.current) {`}<br />
                        {`        inputNameElement.current.focus();`}<br />
                        {`    }`}<br />
                        {`}, [isShown]);`}
                    </code>
                    <p><strong>Flow:</strong> <code>ref=&#123;inputNameElement&#125;</code> tells React to put the real DOM &lt;input&gt; element into <code>inputNameElement.current</code>. Then <code>.focus()</code> moves the cursor there — something React's Virtual DOM cannot do.</p>
                    <p><strong>Safety check:</strong> <code>if (inputNameElement.current)</code> — when form is hidden, the input doesn't exist in DOM, so <code>.current</code> is null. Without this check, calling <code>.focus()</code> on null crashes.</p>

                    <h3>2. Silent Storage — Session Counter (lines 44, 66-67)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Declaration (line 44)`}<br />
                        {`const getUsersSessionAdd = useRef(0);`}<br /><br />
                        {`// Updated inside addNewUser (lines 66-67)`}<br />
                        {`getUsersSessionAdd.current++;`}<br />
                        {`console.log("Users added in this session:", getUsersSessionAdd.current);`}
                    </code>
                    <p><strong>Why useRef and not useState?</strong> This counter is NOT shown on screen — it's just logged to console. If we used useState, every <code>setCount(prev =&gt; prev + 1)</code> would trigger a re-render for no reason. useRef updates silently.</p>

                    <h3>Real-World Examples from TilliPay Codebase</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>uploadTextFileModal.jsx</strong> — <code>inputFile2 = useRef()</code> holds a hidden file input. Button click triggers <code>inputFile2.current.click()</code> to open file picker. The real input is hidden with CSS.</li>
                        <li><strong>Extension/index.jsx</strong> — <code>didMountRef = useRef(false)</code> skips useEffect on first render. Set to true after first run, so the effect only does work on subsequent dependency changes.</li>
                    </ul>

                    <h3>Summary</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>DOM access</strong> — <code>ref=&#123;inputRef&#125;</code> + <code>ref.current.focus()</code></li>
                        <li><strong>Silent storage</strong> — <code>ref.current++</code> without re-render</li>
                        <li><strong>Safety check</strong> — always <code>if (ref.current)</code> before DOM operations</li>
                        <li><strong>Works with useEffect</strong> — DOM operations happen after render, inside useEffect</li>
                    </ul>
                </div>
            }
        </div>
    )
}
