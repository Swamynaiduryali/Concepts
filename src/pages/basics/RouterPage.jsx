export const RouterPage = () => {
    return (
        <div>
            <h1>React Router</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Third-party library: <code>react-router-dom</code> — React has no built-in routing.
            </p>

            <h2>What is Routing?</h2>
            <p>
                In a normal HTML website, clicking a link sends a new request to the server and the
                entire page reloads. In React (Single Page Application), the browser loads one HTML page
                only once. After that, React swaps components on screen without any page reload.
                The URL changes but only the content area updates — no white flash, no server request.
            </p>

            <h2>The 4 Key Pieces</h2>

            <h3>1. BrowserRouter</h3>
            <p>
                The gate of the hotel. It wraps the entire application and watches the browser URL bar.
                Whenever the URL changes, it notifies the components inside.
                <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                    {`<BrowserRouter basename="/concepts">`}<br />
                    {`  <App />`}<br />
                    {`</BrowserRouter>`}
                </code>
                <strong>basename</strong> sets the starting URL prefix. All routes will begin with <code>/concepts</code>.
                Lives in <strong>main.jsx</strong> — wraps everything once.
            </p>

            <h3>2. Routes</h3>
            <p>
                The receptionist inside the hotel. It holds the list of all available rooms (routes).
                When a URL comes in through BrowserRouter, Routes checks all its Route children
                and finds the matching one. Only ONE route matches at a time.
                <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                    {`<Routes>`}<br />
                    {`  <Route path="/hooks/useState" element={<UseStatePage />} />`}<br />
                    {`  <Route path="/hooks/useEffect" element={<UseEffectPage />} />`}<br />
                    {`</Routes>`}
                </code>
                Lives in <strong>App.jsx</strong> — in the right content area.
            </p>

            <h3>3. Route</h3>
            <p>
                A room with its address label. Each Route defines: "if URL matches this <code>path</code>,
                show this <code>element</code> (component)."
                <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                    {`<Route path="/hooks/useState" element={<UseStatePage />} />`}
                </code>
                <strong>path</strong> = the URL to match. <strong>element</strong> = the component to render.
                Lives inside <strong>Routes</strong>.
            </p>

            <h3>4. Link</h3>
            <p>
                The trigger. It looks like an <code>&lt;a&gt;</code> tag in the browser but when clicked
                it changes the URL <strong>without reloading the page</strong>. That's the only difference
                from a regular anchor tag. Link's job is done after changing the URL — it does NOT
                show any component.
                <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                    {`// React Router way — no reload`}<br />
                    {`<Link to="/hooks/useState">useState</Link>`}<br /><br />
                    {`// Normal HTML way — full page reload (DON'T use in React)`}<br />
                    {`<a href="/hooks/useState">useState</a>`}
                </code>
                Lives in <strong>Sidebar.jsx</strong> — the navigation.
            </p>

            <h2>The Complete Flow</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                <thead>
                    <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                        <th style={{ padding: 8, border: '1px solid #ddd' }}>Step</th>
                        <th style={{ padding: 8, border: '1px solid #ddd' }}>What Happens</th>
                        <th style={{ padding: 8, border: '1px solid #ddd' }}>Where</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>1. User clicks</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>Link changes URL to /concepts/hooks/useState</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>Sidebar.jsx</td>
                    </tr>
                    <tr>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>2. URL changes</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>BrowserRouter detects URL change, notifies Routes</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>main.jsx</td>
                    </tr>
                    <tr>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>3. Route matching</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>Routes checks all Route paths — finds the match</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>App.jsx</td>
                    </tr>
                    <tr>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>4. Component renders</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>Matching Route's element (UseStatePage) is shown</td>
                        <td style={{ padding: 8, border: '1px solid #ddd' }}>App.jsx → right content area</td>
                    </tr>
                </tbody>
            </table>
            <p>
                The sidebar stays the same on every page — it's outside Routes. Only the right
                content area swaps components based on the URL.
            </p>

            <h2>Key Points for Interview</h2>
            <ul style={{ lineHeight: 2 }}>
                <li>React Router is client-side routing — Single Page Application (SPA).</li>
                <li>Server sends one HTML page once. After that, React handles all navigation.</li>
                <li>Link changes the URL without page reload (uses History API internally).</li>
                <li>Link's job is ONLY to change the URL — Route decides what to show.</li>
                <li>The URL is the bridge between Link (in Sidebar) and Route (in App).</li>
                <li>basename sets the URL prefix — all routes start with it.</li>
                <li>path="*" catches unmatched URLs — used for 404 pages.</li>
            </ul>

            <h2>Answer</h2>
            <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                "React Router is a client-side routing library for SPAs. It has 4 key pieces:
                BrowserRouter wraps the app and watches the URL bar. Link changes the URL without page reload
                using the History API — unlike an anchor tag which triggers a full reload. Routes holds all
                the route definitions and matches the current URL. Route maps a path to a component.
                When a Link is clicked, the URL changes, BrowserRouter detects it, Routes finds the matching
                Route, and that Route's component renders — all without a server request or page reload.
                Only the content area updates while shared layout (like a sidebar) stays in place."
            </p>
        </div>
    )
}
