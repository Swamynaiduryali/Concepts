import { useState } from 'react';

export const KeysPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);
    return (
        <div>
            <h1>Keys in Lists</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Unique identifiers that help React track which items changed, were added, or removed in a list.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What are Keys?</h2>
                    <p>
                        When rendering a list with <code>.map()</code>, each item needs a <code>key</code> prop.
                        React uses keys to identify which items changed, were added, or removed — so it can
                        update the DOM efficiently instead of re-rendering the entire list.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`users.map((item) => (`}<br />
                        {`    <li key={item.id}>{item.name}</li>`}<br />
                        {`))`}
                    </code>

                    <h2>Why Not Array Index?</h2>
                    <p>
                        Using array index as key causes bugs when items are added, deleted, or reordered:
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// BEFORE delete:`}<br />
                        {`// index 0 → Alice (key=0)`}<br />
                        {`// index 1 → Bob   (key=1)`}<br />
                        {`// index 2 → Carol (key=2)`}<br /><br />
                        {`// AFTER deleting Bob:`}<br />
                        {`// index 0 → Alice (key=0) ← same key, same person ✓`}<br />
                        {`// index 1 → Carol (key=1) ← key=1 was Bob! React thinks Carol IS Bob ✗`}<br /><br />
                        {`// React reuses Bob's DOM element for Carol — wrong state, wrong animations`}
                    </code>

                    <h2>What Makes a Good Key?</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Key Source</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Good/Bad</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Why</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>item.id</code> (from database)</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Best</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Unique, stable, never changes</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>Date.now()</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>OK</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Unique at creation time, good for client-generated items</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>index</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Bad</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Changes when items are added/deleted/reordered</td>
                            </tr>
                        </tbody>
                    </table>
                    <p><strong>Index is OK ONLY</strong> for static lists that never change (no add, delete, or reorder).</p>

                    <h2>Key Rules</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Must be unique</strong> among siblings (not globally)</li>
                        <li><strong>Must be stable</strong> — same item always gets the same key</li>
                        <li><strong>Don't generate in render</strong> — <code>key=&#123;Math.random()&#125;</code> creates new key every render = React destroys and recreates the element every time</li>
                    </ul>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "Keys help React identify which list items changed, were added, or removed. I always use unique
                        stable IDs from the data (like database IDs) — never array index for dynamic lists, because
                        index changes when items are added or deleted, causing React to mismatch elements and produce
                        rendering bugs. Keys must be unique among siblings and stable across renders."
                    </p>
                </div>}

            {/* ========== CODE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Code Walkthrough" : "Show Code Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>Keys in UserManagementApp</h2>

                    <h3>User List Keys (UsersList.jsx lines 41-56)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`users.map((item) => {`}<br />
                        {`    return (`}<br />
                        {`        <li key={item.id}>`}<br />
                        {`            {item.name} - {item.email} - {item.role}`}<br />
                        {`            <button onClick={() => onDelete(item.id)}>Delete</button>`}<br />
                        {`        </li>`}<br />
                        {`    )`}<br />
                        {`})`}
                    </code>
                    <p><code>key=&#123;item.id&#125;</code> — each user has a unique ID. For mockUsers it's 1, 2, 3... For manually added users it's <code>Date.now()</code>.</p>

                    <h3>Why item.id and not index?</h3>
                    <p>This is a dynamic list — users are added and deleted. If we used index:</p>
                    <ul style={{ lineHeight: 2 }}>
                        <li>Delete user at index 1 → all items after shift up → React thinks index 1 is now a different person</li>
                        <li>With <code>item.id</code> → delete user with id=2 → React knows exactly which element to remove, others stay untouched</li>
                    </ul>

                    <h3>Where the ID Comes From (UserManagementApp.jsx line 58)</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`{ id: Date.now(), name, email, role }`}
                    </code>
                    <p><code>Date.now()</code> returns a unique timestamp (milliseconds since 1970). In production, the backend generates the ID.</p>
                </div>
            }
        </div>
    )
}
