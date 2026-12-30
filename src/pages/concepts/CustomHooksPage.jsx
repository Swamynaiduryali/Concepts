import { useState } from 'react';

export const CustomHooksPage = () => {
    const [show, setShow] = useState(false);
    return (
        <div>
            <h1>Custom Hooks</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Extract reusable logic from components into functions that start with "use".
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is a Custom Hook?</h2>
                    <p>
                        A custom hook is a regular JavaScript function that starts with "use" and can call
                        other hooks (useState, useEffect, etc.) inside it. It extracts reusable logic
                        so multiple components can share the same behavior without duplicating code.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Custom hook — reusable logic`}<br />
                        {`function useToggle(initialValue = false) {`}<br />
                        {`    const [value, setValue] = useState(initialValue);`}<br />
                        {`    const toggle = () => setValue((prev) => !prev);`}<br />
                        {`    return [value, toggle];`}<br />
                        {`}`}<br /><br />
                        {`// Used in any component:`}<br />
                        {`const [isShown, toggleForm] = useToggle(true);`}<br />
                        {`const [isDark, toggleTheme] = useToggle(false);`}
                    </code>

                    <h2>Rules</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Name must start with "use"</strong> — React uses this to enforce hook rules (linter checks)</li>
                        <li><strong>Can call other hooks</strong> — useState, useEffect, useRef, other custom hooks</li>
                        <li><strong>Returns whatever you want</strong> — value, array, object, function</li>
                        <li><strong>Each component gets its own state</strong> — calling the same custom hook in two components creates separate state instances</li>
                    </ul>

                    <h2>Common Custom Hooks</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Hook</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>What It Does</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>useFetch(url)</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Fetches data, returns &#123;data, loading, error&#125;</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>useToggle()</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Boolean toggle — [value, toggle]</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>useLocalStorage(key)</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>State that persists in localStorage</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>useDebounce(value, delay)</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Delays updating a value (for search inputs)</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Example: useFetch</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`function useFetch(url) {`}<br />
                        {`    const [data, setData] = useState(null);`}<br />
                        {`    const [loading, setLoading] = useState(true);`}<br />
                        {`    const [error, setError] = useState(null);`}<br /><br />
                        {`    useEffect(() => {`}<br />
                        {`        const fetchData = async () => {`}<br />
                        {`            try {`}<br />
                        {`                const response = await fetch(url);`}<br />
                        {`                const json = await response.json();`}<br />
                        {`                setData(json);`}<br />
                        {`            } catch (err) {`}<br />
                        {`                setError(err);`}<br />
                        {`            } finally {`}<br />
                        {`                setLoading(false);`}<br />
                        {`            }`}<br />
                        {`        };`}<br />
                        {`        fetchData();`}<br />
                        {`    }, [url]);`}<br /><br />
                        {`    return { data, loading, error };`}<br />
                        {`}`}<br /><br />
                        {`// Usage:`}<br />
                        {`const { data: users, loading, error } = useFetch("/api/users");`}
                    </code>

                    <h2>When to Create a Custom Hook</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li>When two or more components share the same stateful logic</li>
                        <li>When a component's logic is complex and you want to separate concerns</li>
                        <li>When you want testable, reusable units of behavior</li>
                    </ul>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "A custom hook is a function starting with 'use' that extracts reusable stateful logic.
                        It can call useState, useEffect, and other hooks inside it. Each component that uses the
                        custom hook gets its own independent state — the logic is shared, not the state.
                        I create custom hooks when multiple components need the same behavior — like useFetch for
                        data loading or useToggle for boolean state."
                    </p>
                </div>}
        </div>
    )
}
