import { useState } from 'react';

export const LiftingStatePage = () => {
    const [show, setShow] = useState(false);
    return (
        <div>
            <h1>Lifting State Up</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Move state to the closest common parent so sibling components can share data.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is Lifting State Up?</h2>
                    <p>
                        When two sibling components need to share or react to the same data, you move (lift)
                        the state to their closest common parent. The parent holds the state and passes it
                        down as props to both children.
                    </p>

                    <h2>The Problem</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// SearchInput has its own state — UsersList can't see it`}<br />
                        {`function SearchInput() {`}<br />
                        {`    const [query, setQuery] = useState("");  // stuck here`}<br />
                        {`    return <input value={query} onChange={...} />;`}<br />
                        {`}`}<br /><br />
                        {`function UsersList() {`}<br />
                        {`    // How do I filter by query? I can't access SearchInput's state!`}<br />
                        {`}`}
                    </code>

                    <h2>The Solution: Lift State to Parent</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`function Parent() {`}<br />
                        {`    const [query, setQuery] = useState("");  // state lives here`}<br /><br />
                        {`    return (`}<br />
                        {`        <>`}<br />
                        {`            <SearchInput query={query} setQuery={setQuery} />`}<br />
                        {`            <UsersList query={query} />  {/* both can access query */}`}<br />
                        {`        </>`}<br />
                        {`    );`}<br />
                        {`}`}<br /><br />
                        {`function SearchInput({ query, setQuery }) {`}<br />
                        {`    return <input value={query} onChange={(e) => setQuery(e.target.value)} />;`}<br />
                        {`}`}<br /><br />
                        {`function UsersList({ query }) {`}<br />
                        {`    const filtered = users.filter(u => u.name.includes(query));`}<br />
                        {`    return filtered.map(u => <li key={u.id}>{u.name}</li>);`}<br />
                        {`}`}
                    </code>

                    <h2>Key Principles</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Single source of truth</strong> — state lives in ONE place (the parent)</li>
                        <li><strong>Data flows down</strong> — parent passes state via props</li>
                        <li><strong>Events flow up</strong> — child calls parent's setter function (passed as prop)</li>
                        <li><strong>Closest common parent</strong> — don't lift higher than needed</li>
                    </ul>

                    <h2>Lifting State vs useContext</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}></th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Lifting State</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useContext</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Passes data via</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Props (parent → child)</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Context (skip levels)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Use when</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>1-2 levels deep</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Many levels deep (prop drilling)</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>In UserManagementApp</h2>
                    <p>
                        Our app already uses this pattern — <code>UserManagementApp</code> (parent) holds <code>users</code> state
                        and passes it down to <code>UsersList</code> (child) as a prop. The <code>deleteUser</code> function
                        is also defined in the parent and passed down as <code>onDelete</code> prop — events flow up.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Parent holds state + logic`}<br />
                        {`const [users, setUsers] = useState([]);`}<br />
                        {`const deleteUser = useCallback((id) => { ... }, []);`}<br /><br />
                        {`// Passes down to child`}<br />
                        {`<UsersList users={users} onDelete={deleteUser} />`}
                    </code>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "Lifting state up means moving state to the closest common parent when sibling components
                        need to share data. The parent holds the state and passes it down as props. Data flows down
                        via props, events flow up via callback functions passed as props. I use this for 1-2 levels
                        of depth. For deeply nested components, I switch to useContext to avoid prop drilling."
                    </p>
                </div>}
        </div>
    )
}
