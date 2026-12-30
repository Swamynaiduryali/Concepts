import { useState } from 'react';

export const ControlledPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>Controlled vs Uncontrolled Components</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Two ways to handle form inputs in React — React controls the value, or the DOM controls it.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>Controlled Component</h2>
                    <p>
                        React controls the input's value. The input displays whatever is in state,
                        and typing updates state via onChange. React is the "single source of truth."
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const [name, setName] = useState("");`}<br /><br />
                        {`<input`}<br />
                        {`    value={name}                              // state controls display`}<br />
                        {`    onChange={(e) => setName(e.target.value)}  // typing updates state`}<br />
                        {`/>`}
                    </code>
                    <p><strong>Two required pieces:</strong></p>
                    <ul style={{ lineHeight: 2 }}>
                        <li><code>value=&#123;name&#125;</code> — React controls what the input shows</li>
                        <li><code>onChange</code> — updates state when user types</li>
                    </ul>
                    <p><strong>Without onChange:</strong> Input is frozen — you can't type because state never updates, and the input always shows the current state value.</p>
                    <p><strong>Without value:</strong> React doesn't control the input — the DOM handles it (becomes uncontrolled).</p>

                    <h2>Uncontrolled Component</h2>
                    <p>
                        The DOM controls the input's value. React doesn't track it in state.
                        You read the value using a ref when needed (e.g., on form submit).
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const inputRef = useRef(null);`}<br /><br />
                        {`<input ref={inputRef} />  // no value prop, no onChange`}<br /><br />
                        {`// Read value when needed:`}<br />
                        {`const name = inputRef.current.value;`}
                    </code>

                    <h2>Comparison</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}></th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Controlled</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Uncontrolled</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Value stored in</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>React state</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>DOM</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Read value via</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>State variable</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>ref.current.value</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Validation</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>On every keystroke</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>On submit only</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Use when</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Most cases (React way)</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>File inputs, simple forms, third-party DOM libs</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "A controlled component has its value tied to React state via value + onChange — React is the
                        single source of truth. An uncontrolled component lets the DOM handle the value, and you read
                        it via ref when needed. I prefer controlled components because they give instant access to
                        the value for validation, conditional rendering, and form logic. I use uncontrolled for
                        file inputs (which can't be controlled) and simple forms where I only need the value on submit."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>Controlled Components in UserManagementApp</h2>

                    <h3>All 3 form inputs are controlled (lines 196-229)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Name input`}<br />
                        {`<input value={name} onChange={(e) => setName(e.target.value)} />`}<br /><br />
                        {`// Email input`}<br />
                        {`<input value={email} onChange={(e) => setEmail(e.target.value)} />`}<br /><br />
                        {`// Role select`}<br />
                        {`<select value={role} onChange={(e) => setRole(e.target.value)}>`}<br />
                        {`    <option value="">Select Role</option>`}<br />
                        {`    ...`}<br />
                        {`</select>`}
                    </code>
                    <p>Every input follows the same pattern: <code>value=&#123;state&#125;</code> + <code>onChange=&#123;updateState&#125;</code>. This lets <code>addNewUser</code> read <code>name</code>, <code>email</code>, <code>role</code> directly from state without touching the DOM.</p>

                    <h3>Why controlled here?</h3>
                    <ul style={{ lineHeight: 2 }}>
                        <li>Validation check: <code>if (name !== "" && email !== "" && role !== "")</code> — instantly available from state</li>
                        <li>Form reset after submit: <code>setName(""); setEmail(""); setRole("");</code> — clears inputs by updating state</li>
                        <li>No need for refs or DOM queries to get input values</li>
                    </ul>

                    <h3>TilliPay Real Example: Uncontrolled</h3>
                    <p>The file upload in <strong>uploadTextFileModal.jsx</strong> uses an uncontrolled input:</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const inputFile2 = useRef();`}<br />
                        {`<input type="file" ref={inputFile2} hidden />`}<br />
                        {`// File inputs CANNOT be controlled — no value prop allowed`}
                    </code>
                </div>
            }
        </div>
    )
}
