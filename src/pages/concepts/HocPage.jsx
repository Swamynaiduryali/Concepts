import { useState } from 'react';

export const HocPage = () => {
    const [show, setShow] = useState(false);
    return (
        <div>
            <h1>Higher-Order Components (HOC)</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                A function that takes a component and returns a new component with added behavior.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is a HOC?</h2>
                    <p>
                        A Higher-Order Component is a function that takes a component as input and returns
                        a new enhanced component. It's a pattern for reusing component logic — like wrapping
                        a gift with extra features.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// HOC: adds loading behavior to any component`}<br />
                        {`function withLoading(WrappedComponent) {`}<br />
                        {`    return function EnhancedComponent({ isLoading, ...props }) {`}<br />
                        {`        if (isLoading) return <h2>Loading...</h2>;`}<br />
                        {`        return <WrappedComponent {...props} />;`}<br />
                        {`    };`}<br />
                        {`}`}<br /><br />
                        {`// Usage:`}<br />
                        {`const UsersListWithLoading = withLoading(UsersList);`}<br />
                        {`<UsersListWithLoading isLoading={true} users={users} />`}
                    </code>

                    <h2>React.memo IS a HOC</h2>
                    <p>You've already used a HOC — <code>React.memo</code>:</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// React.memo takes a component, returns an enhanced version`}<br />
                        {`export const UsersList = React.memo(({ users, onDelete }) => {`}<br />
                        {`    // ... this component now skips re-renders when props are same`}<br />
                        {`});`}
                    </code>
                    <p>Pattern: <code>React.memo(Component)</code> → takes a component → returns a new one with memoization added.</p>

                    <h2>HOC vs Custom Hooks</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}></th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>HOC</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Custom Hook</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Pattern</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Wraps component</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Called inside component</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Returns</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>New component</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Values/functions</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Era</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Older pattern (pre-hooks)</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Modern (hooks era)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Use today</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>React.memo, connect() from Redux</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Preferred for new logic</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Naming Convention</h2>
                    <p>HOC functions start with "with" — <code>withLoading</code>, <code>withAuth</code>, <code>withTheme</code>.</p>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "A Higher-Order Component is a function that takes a component and returns a new enhanced component.
                        React.memo is a built-in HOC — it takes a component and returns one with memoization.
                        HOCs were the main pattern for reusing logic before hooks. Today, custom hooks are preferred
                        for most cases, but HOCs are still used for things like React.memo and Redux's connect().
                        The naming convention is 'with' prefix — withLoading, withAuth."
                    </p>
                </div>}
        </div>
    )
}
