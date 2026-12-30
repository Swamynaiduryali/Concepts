import { useState } from 'react';

export const LazySuspensePage = () => {
    const [show, setShow] = useState(false);
    return (
        <div>
            <h1>React.lazy + Suspense</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Code splitting — load components only when they're needed, not upfront.
            </p>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is Code Splitting?</h2>
                    <p>
                        By default, React bundles ALL components into one JavaScript file. The user downloads
                        everything upfront — even pages they may never visit. Code splitting breaks the bundle
                        into smaller chunks that load on demand.
                    </p>

                    <h2>React.lazy</h2>
                    <p>Loads a component only when it's rendered for the first time:</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Normal import — loaded immediately with the bundle`}<br />
                        {`import UserManagementApp from './pages/UserManagementApp';`}<br /><br />
                        {`// Lazy import — loaded only when component is rendered`}<br />
                        {`const UserManagementApp = React.lazy(() => import('./pages/UserManagementApp'));`}
                    </code>
                    <p><strong>Requirements:</strong> The lazy-loaded component must use <code>export default</code>.</p>

                    <h2>Suspense</h2>
                    <p>Shows a fallback UI (loading spinner, text, etc.) while the lazy component loads:</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`<Suspense fallback={<h2>Loading...</h2>}>`}<br />
                        {`    <UserManagementApp />  {/* shows fallback until this loads */}`}<br />
                        {`</Suspense>`}
                    </code>

                    <h2>With React Router</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const UseStatePage = React.lazy(() => import('./pages/hooks/UseStatePage'));`}<br />
                        {`const UseEffectPage = React.lazy(() => import('./pages/hooks/UseEffectPage'));`}<br /><br />
                        {`<Suspense fallback={<h2>Loading page...</h2>}>`}<br />
                        {`    <Routes>`}<br />
                        {`        <Route path="/hooks/useState" element={<UseStatePage />} />`}<br />
                        {`        <Route path="/hooks/useEffect" element={<UseEffectPage />} />`}<br />
                        {`    </Routes>`}<br />
                        {`</Suspense>`}
                    </code>
                    <p>Each route's component loads only when the user navigates to that page.</p>

                    <h2>When to Use</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>Route-based splitting</strong> — each page loads on navigation (most common)</li>
                        <li><strong>Heavy components</strong> — modals, charts, editors that aren't always needed</li>
                        <li><strong>Below-the-fold content</strong> — content the user has to scroll to see</li>
                    </ul>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "React.lazy enables code splitting by loading components only when they're rendered, not upfront.
                        It works with dynamic import() and requires the component to use default export.
                        Suspense wraps the lazy component and shows a fallback UI while it loads.
                        I typically use it for route-based code splitting — each page loads only when the user
                        navigates to it, reducing the initial bundle size."
                    </p>
                </div>}
        </div>
    )
}
