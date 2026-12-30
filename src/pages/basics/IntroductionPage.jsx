import { useState } from 'react';

export const IntroductionPage = () => {
    const [show, setShow] = useState(false);
    return (
        <div>
            <h1>Introduction to React</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                The fundamentals — what React is, how it works under the hood, and why it exists.
            </p>

            <button style={{ padding: '8px 16px', cursor: 'pointer' }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>

                    {/* ========== WHAT IS REACT ========== */}
                    <h2>1. What is React?</h2>
                    <p>
                        React is a <strong>JavaScript library</strong> for building user interfaces. Not a framework —
                        a library. The difference: a framework (like Angular) gives you everything (routing, state management,
                        HTTP client). React gives you ONLY the UI layer — you pick your own tools for the rest
                        (React Router for routing, Redux for state, fetch/axios for HTTP).
                    </p>
                    <p>
                        Created by Facebook (Meta) in 2013. Used by Facebook, Instagram, Netflix, Airbnb, and most modern web apps.
                    </p>

                    {/* ========== SPA ========== */}
                    <h2>2. Single Page Application (SPA)</h2>
                    <p>
                        Traditional websites: every link click loads a NEW HTML page from the server. The entire page reloads.
                    </p>
                    <p>
                        SPA: ONE HTML page is loaded initially. When you click links, React swaps components in and out —
                        the page never reloads. This is why React Router uses <code>&lt;Link&gt;</code> instead of <code>&lt;a&gt;</code> —
                        it changes the URL and renders a different component without a full page reload.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Traditional website:`}<br />
                        {`// Click "About" → browser requests /about.html → full page reload`}<br /><br />
                        {`// React SPA:`}<br />
                        {`// Click "About" → React unmounts HomePage, mounts AboutPage → no reload`}
                    </code>

                    {/* ========== COMPONENTS ========== */}
                    <h2>3. Components</h2>
                    <p>
                        A component is a <strong>function that returns JSX</strong> (what to show on screen).
                        The entire UI is built from components — like building blocks. Each component is a reusable,
                        independent piece.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// A component is just a function`}<br />
                        {`function UserCard({ name, email }) {`}<br />
                        {`    return (`}<br />
                        {`        <div>`}<br />
                        {`            <h2>{name}</h2>`}<br />
                        {`            <p>{email}</p>`}<br />
                        {`        </div>`}<br />
                        {`    );`}<br />
                        {`}`}<br /><br />
                        {`// Used like an HTML tag:`}<br />
                        {`<UserCard name="Swamy" email="swamy@test.com" />`}
                    </code>
                    <p><strong>Props</strong> — data passed from parent to child (read-only). Like function arguments.</p>
                    <p><strong>State</strong> — data owned by the component (changeable via useState). Triggers re-render when changed.</p>
                    <p><strong>One-way data flow</strong> — data flows parent → child via props. Never child → parent directly. Child communicates up by calling callback functions passed as props.</p>

                    {/* ========== JSX ========== */}
                    <h2>4. JSX</h2>
                    <p>
                        JSX looks like HTML but it's NOT HTML. It's a syntax extension for JavaScript.
                        Browsers can't understand JSX — it needs to be compiled first.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// You write JSX:`}<br />
                        {`<h1 className="title">Hello</h1>`}<br /><br />
                        {`// Babel compiles it to:`}<br />
                        {`React.createElement("h1", { className: "title" }, "Hello")`}
                    </code>
                    <p><strong>Key differences from HTML:</strong></p>
                    <ul style={{ lineHeight: 2 }}>
                        <li><code>className</code> instead of <code>class</code> (class is a reserved word in JS)</li>
                        <li><code>htmlFor</code> instead of <code>for</code> (for is a reserved word in JS)</li>
                        <li>Self-closing tags required: <code>&lt;img /&gt;</code>, <code>&lt;input /&gt;</code></li>
                        <li>JavaScript expressions in curly braces: <code>&#123;name&#125;</code>, <code>&#123;2 + 2&#125;</code></li>
                    </ul>

                    {/* ========== BABEL ========== */}
                    <h2>5. Babel (Compiler)</h2>
                    <p>
                        Babel is a JavaScript compiler. Its job in React: convert JSX into <code>React.createElement()</code>
                        calls that browsers can understand.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// BEFORE Babel (what you write):`}<br />
                        {`function App() {`}<br />
                        {`    return <div><h1>Hello</h1><p>World</p></div>`}<br />
                        {`}`}<br /><br />
                        {`// AFTER Babel (what the browser sees):`}<br />
                        {`function App() {`}<br />
                        {`    return React.createElement("div", null,`}<br />
                        {`        React.createElement("h1", null, "Hello"),`}<br />
                        {`        React.createElement("p", null, "World")`}<br />
                        {`    )`}<br />
                        {`}`}
                    </code>
                    <p>
                        You never call <code>React.createElement</code> yourself — Babel does it for you.
                        Tools like Vite and Webpack run Babel automatically during the build process.
                    </p>

                    {/* ========== REACT vs REACT-DOM ========== */}
                    <h2>6. react vs react-dom</h2>
                    <p>Two separate packages with different jobs:</p>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Package</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Job</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>react</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Creates React elements (plain JavaScript objects that describe what to show). Provides hooks (useState, useEffect, etc.). Platform-independent.</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>react-dom</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Takes those React elements and renders them into the actual browser DOM. Browser-specific.</td>
                            </tr>
                        </tbody>
                    </table>
                    <p><strong>Why separate?</strong> React can target different platforms:</p>
                    <ul style={{ lineHeight: 2 }}>
                        <li><code>react</code> + <code>react-dom</code> → Web (browser)</li>
                        <li><code>react</code> + <code>react-native</code> → Mobile (iOS/Android)</li>
                    </ul>
                    <p>The <code>react</code> package is the same — the renderer changes based on the platform.</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// In main.jsx:`}<br />
                        {`import { createRoot } from 'react-dom/client';`}<br /><br />
                        {`createRoot(document.getElementById('root'))  // find the real DOM element`}<br />
                        {`    .render(<App />);                         // render React elements into it`}
                    </code>

                    {/* ========== REACT ELEMENTS ========== */}
                    <h2>7. React Elements</h2>
                    <p>
                        A React element is a <strong>plain JavaScript object</strong> that describes what should appear on screen.
                        It's NOT a DOM element — it's a lightweight description of one.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// JSX:`}<br />
                        {`<h1 className="title">Hello</h1>`}<br /><br />
                        {`// Becomes this React element (plain object):`}<br />
                        {`{`}<br />
                        {`    type: "h1",`}<br />
                        {`    props: { className: "title", children: "Hello" }`}<br />
                        {`}`}<br /><br />
                        {`// react-dom then converts this object into a real DOM element:`}<br />
                        {`// <h1 class="title">Hello</h1>  ← actual browser DOM`}
                    </code>
                    <p><strong>Flow:</strong> JSX → (Babel) → React.createElement() → React element (JS object) → (react-dom) → Real DOM element</p>

                    {/* ========== REAL DOM ========== */}
                    <h2>8. Real DOM (Document Object Model)</h2>
                    <p>
                        The DOM is the browser's representation of the HTML page as a tree of objects.
                        Every HTML element (div, h1, input) is a node in this tree.
                    </p>
                    <p><strong>The problem:</strong> Manipulating the real DOM is slow. Every change triggers:</p>
                    <ul style={{ lineHeight: 2 }}>
                        <li>Recalculate CSS styles</li>
                        <li>Recalculate layout (positions, sizes)</li>
                        <li>Repaint pixels on screen</li>
                    </ul>
                    <p>
                        If you update 10 things one by one, the browser does this expensive process 10 times.
                        React solves this by batching changes using the Virtual DOM.
                    </p>

                    {/* ========== VIRTUAL DOM ========== */}
                    <h2>9. Virtual DOM (VDOM)</h2>
                    <p>
                        The Virtual DOM is a <strong>lightweight JavaScript copy</strong> of the real DOM.
                        It's just a tree of React elements (plain objects) — much faster to create and compare
                        than actual DOM nodes.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Real DOM: heavy browser objects with hundreds of properties`}<br />
                        {`// Virtual DOM: simple JS objects like { type: "div", props: {...}, children: [...] }`}
                    </code>
                    <p>
                        When state changes, React creates a NEW Virtual DOM tree (by calling your component functions again),
                        compares it with the PREVIOUS Virtual DOM tree, finds the differences, and applies ONLY those
                        differences to the real DOM.
                    </p>

                    {/* ========== DIFFING ========== */}
                    <h2>10. Diffing</h2>
                    <p>
                        Diffing is the process of <strong>comparing</strong> the old Virtual DOM with the new Virtual DOM
                        to find what changed.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// Old VDOM:`}<br />
                        {`<ul>`}<br />
                        {`    <li>Alice</li>`}<br />
                        {`    <li>Bob</li>`}<br />
                        {`</ul>`}<br /><br />
                        {`// New VDOM (after adding Carol):`}<br />
                        {`<ul>`}<br />
                        {`    <li>Alice</li>`}<br />
                        {`    <li>Bob</li>`}<br />
                        {`    <li>Carol</li>  ← diffing finds: this is new`}<br />
                        {`</ul>`}
                    </code>
                    <p><strong>Two rules React uses for fast diffing:</strong></p>
                    <ul style={{ lineHeight: 2 }}>
                        <li>Different element type (div → span) = destroy old tree, build new one</li>
                        <li>Same element type = compare attributes/props, update only what changed</li>
                    </ul>
                    <p>This is why <strong>keys</strong> matter in lists — they help React identify which items changed, were added, or removed during diffing.</p>

                    {/* ========== RECONCILIATION ========== */}
                    <h2>11. Reconciliation</h2>
                    <p>
                        Reconciliation is the <strong>entire process</strong> of updating the UI when state changes.
                        Diffing is one step within reconciliation.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`State changes (setState)`}<br />
                        {`    → React calls your component function again`}<br />
                        {`    → Creates new Virtual DOM tree`}<br />
                        {`    → DIFFING: compares old vs new VDOM`}<br />
                        {`    → Finds minimal set of changes`}<br />
                        {`    → Applies ONLY those changes to real DOM`}<br />
                        {`    → Browser repaints only the affected parts`}
                    </code>
                    <p>
                        <strong>Key point:</strong> React doesn't re-render the entire page. It calculates the minimum number of
                        DOM operations needed and batches them together. This is what makes React fast.
                    </p>

                    {/* ========== THE FULL PICTURE ========== */}
                    <h2>The Full Picture</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`You write JSX`}<br />
                        {`    → Babel compiles to React.createElement() calls`}<br />
                        {`    → React creates element objects (Virtual DOM)`}<br />
                        {`    → react-dom renders them to real DOM (first paint)`}<br /><br />
                        {`State changes`}<br />
                        {`    → React re-runs component (new VDOM)`}<br />
                        {`    → Diffing (compare old vs new VDOM)`}<br />
                        {`    → Reconciliation (apply minimal changes to real DOM)`}<br />
                        {`    → Browser repaints only what changed`}
                    </code>

                    {/* ========== ANSWER ========== */}
                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "React is a JavaScript library for building UIs using components — functions that return JSX.
                        JSX is compiled by Babel into React.createElement() calls, which create lightweight JavaScript objects
                        called React elements. react-dom takes these elements and renders them into the browser's real DOM.
                        When state changes, React creates a new Virtual DOM tree, diffs it against the previous one to find
                        what changed, and through reconciliation applies only the minimal changes to the real DOM. This is
                        what makes React fast — it avoids expensive full-page DOM updates by batching and minimizing changes.
                        React uses a one-way data flow: data goes from parent to child via props, and events flow up via
                        callback functions."
                    </p>
                </div>}
        </div>
    )
}
