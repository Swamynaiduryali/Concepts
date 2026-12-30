import { useState } from 'react';
import { UsersList } from '../components/UsersList';
import { addUser, deleteUser } from '../redux/usersSlice';
import { useSelector, useDispatch } from 'react-redux';

export const ReduxTestPage = () => {
    const [show, setShow] = useState(false);
    const [showCode, setShowCode] = useState(false);

    const dispatch = useDispatch();
    const users = useSelector((state) => state.users);

    return (
        <div>
            <h1>Redux Toolkit</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Global state management — state lives outside components in a central store.
            </p>

            {/* ========== LIVE CODE EXAMPLE ========== */}
            <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8, marginBottom: 20 }}>
                <h2>Live Example — Redux Store</h2>
                <p style={{ color: '#666', marginBottom: 16 }}>
                    Add and delete users — data lives in the Redux store, not inside this component.
                </p>
                <button style={{ marginBottom: 10, padding: '8px 16px', cursor: 'pointer' }} onClick={() => dispatch(addUser({
                    id: Date.now(),
                    name: "Swamy",
                    email: "test@gmail.com",
                    role: "Admin"
                }))}>
                    Add User
                </button>

                <UsersList users={users} onDelete={(id) => dispatch(deleteUser({ id: id }))} />
            </div>

            {/* ========== CONCEPT DOCUMENTATION ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginRight: 8 }} onClick={() => setShow((prev) => !prev)}>
                {show ? "Hide Explanation" : "Show Explanation"}
            </button>
            {show &&
                <div style={{ marginTop: 16 }}>
                    <h2>What is Redux Toolkit?</h2>
                    <p>
                        Redux Toolkit (RTK) is the official way to use Redux. It's a global state management library —
                        state lives outside all components in a central "store." Any component can read from or write to the store
                        without prop drilling or parent-child relationships.
                    </p>

                    <h2>Why Redux? (useState vs useContext vs Redux)</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}></th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useState</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useContext</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Redux</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Where state lives</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Inside one component</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Inside a Provider</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Outside all components (store)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>How to share</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Props (parent → child)</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>useContext (any child)</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>useSelector (any component)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Dies when</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Component unmounts</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Provider unmounts</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>App closes</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>DevTools</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>No</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>No</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Yes — time travel, action log</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Use when</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Local UI state</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Theme, auth, language</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Large app, complex state</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>Two Packages</h2>
                    <ul style={{ lineHeight: 2 }}>
                        <li><strong>@reduxjs/toolkit</strong> — the core: createSlice, configureStore (the state logic)</li>
                        <li><strong>react-redux</strong> — the bridge: Provider, useSelector, useDispatch (connects Redux to React components)</li>
                    </ul>
                    <p>Redux is NOT React-specific. It works with any framework. <code>react-redux</code> is what makes it work with React.</p>

                    <h2>Core Concepts</h2>

                    <h3>1. Slice (createSlice)</h3>
                    <p>A "slice" is one piece of the total app state. It bundles together: the data, and the functions that change it.</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`createSlice({`}<br />
                        {`    name: "users",           // label`}<br />
                        {`    initialState: [],         // starting data (like useState([]))`}<br />
                        {`    reducers: {               // functions that change state`}<br />
                        {`        addUser: (state, action) => { ... },`}<br />
                        {`        deleteUser: (state, action) => { ... }`}<br />
                        {`    }`}<br />
                        {`})`}
                    </code>
                    <p><strong>Reducers</strong> — functions that take current state + action, and produce new state. Same concept as <code>setUsers(prev =&gt; newValue)</code> — <code>state</code> is <code>prev</code>, <code>action.payload</code> is the data you passed.</p>

                    <h3>2. Store (configureStore)</h3>
                    <p>Holds all slices in one place. The "database" of your frontend.</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`configureStore({`}<br />
                        {`    reducer: {`}<br />
                        {`        users: usersReducer,    // state.users`}<br />
                        {`        auth: authReducer,      // state.auth`}<br />
                        {`    }`}<br />
                        {`})`}
                    </code>
                    <p>Each key becomes the path: <code>state.users</code>, <code>state.auth</code>.</p>

                    <h3>3. Provider</h3>
                    <p>Wraps your app in <code>main.jsx</code> — same concept as <code>ThemeContext.Provider</code>. Makes the store accessible to all components.</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`<Provider store={store}>`}<br />
                        {`    <App />`}<br />
                        {`</Provider>`}
                    </code>

                    <h3>4. useSelector — READ from store</h3>
                    <p>Reaches into the store and grabs the data you need. Like <code>useContext</code> but for Redux.</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const users = useSelector((state) => state.users);`}<br />
                        {`// state = entire store`}<br />
                        {`// state.users = the users slice data`}
                    </code>

                    <h3>5. useDispatch — WRITE to store</h3>
                    <p>The ONLY way to change the store. Sends an action to the reducer.</p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`const dispatch = useDispatch();`}<br />
                        {`dispatch(addUser({ id: 1, name: "Swamy" }));`}<br />
                        {`// { id: 1, name: "Swamy" } arrives as action.payload in the reducer`}
                    </code>

                    <h2>Immer — Why Mutation is Safe in Reducers</h2>
                    <p>
                        Redux Toolkit includes Immer internally. When you write <code>state.push(item)</code> in a reducer,
                        you're NOT pushing to the real state. Immer gives you a draft copy, intercepts your mutations,
                        and creates a new immutable object behind the scenes.
                    </p>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`// In Redux Toolkit reducers — BOTH are valid:`}<br /><br />
                        {`// Choice A: Mutate (Immer handles immutability)`}<br />
                        {`addUser: (state, action) => { state.push(action.payload) }`}<br /><br />
                        {`// Choice B: Return new value`}<br />
                        {`addUser: (state, action) => [...state, action.payload]`}<br /><br />
                        {`// RULE: Either mutate OR return. Never both in the same reducer.`}
                    </code>

                    <h2>The Complete Flow</h2>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`Component: dispatch(addUser({name: "Swamy"}))`}<br />
                        {`    → Redux finds the addUser reducer`}<br />
                        {`    → Reducer runs: state.push(action.payload)`}<br />
                        {`    → Immer creates new immutable state`}<br />
                        {`    → Store updates`}<br />
                        {`    → useSelector detects change`}<br />
                        {`    → Component re-renders with new data`}
                    </code>

                    <h2>Answer</h2>
                    <p style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc' }}>
                        "Redux Toolkit is a global state management library. State lives outside components in a central store,
                        so any component can read it with useSelector and update it with useDispatch. I define state and
                        reducers in a slice using createSlice, register slices in the store with configureStore, and wrap
                        the app with Provider to make the store accessible. Redux Toolkit uses Immer internally so I can
                        write mutation-style code in reducers — Immer converts it to immutable updates behind the scenes.
                        I use Redux for large apps with complex state shared across many components. For simple shared state
                        like theme or auth, useContext is enough."
                    </p>
                </div>}

            {/* ========== EXAMPLE WALKTHROUGH ========== */}
            <button style={{ padding: '8px 16px', cursor: 'pointer', marginTop: 12 }} onClick={() => setShowCode((prev) => !prev)}>
                {showCode ? "Hide Example Walkthrough" : "Show Example Walkthrough"}
            </button>
            {showCode &&
                <div style={{ marginTop: 16, padding: 20, background: '#fafffe', border: '1px solid #d0e8d0', borderRadius: 8 }}>
                    <h2>How This Example Works — File by File</h2>
                    <p style={{ color: '#666', marginBottom: 16 }}>
                        4 files work together to make this Redux example run.
                    </p>

                    <h3>File 1: usersSlice.js — Define Data + Reducers</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`import { createSlice } from '@reduxjs/toolkit';`}<br /><br />
                        {`export const usersData = createSlice({`}<br />
                        {`    name: 'users',`}<br />
                        {`    initialState: [],`}<br />
                        {`    reducers: {`}<br />
                        {`        addUser: (state, action) => { state.push(action.payload) },`}<br />
                        {`        deleteUser: (state, action) =>`}<br />
                        {`            state.filter((item) => action.payload.id !== item.id)`}<br />
                        {`    }`}<br />
                        {`});`}<br /><br />
                        {`export const { addUser, deleteUser } = usersData.actions;`}
                    </code>
                    <p><strong>What:</strong> Defines users data (starts as empty array) and two ways to change it (add and delete).</p>
                    <p><strong>Two exports:</strong></p>
                    <ul style={{ lineHeight: 2 }}>
                        <li><code>usersData.actions</code> → <code>addUser</code>, <code>deleteUser</code> — components use these with dispatch</li>
                        <li><code>usersData.reducer</code> — the store needs this to register the slice</li>
                    </ul>
                    <p><strong>addUser uses <code>state.push()</code></strong> — normally push mutates and is bad in React. But Immer makes it safe in Redux reducers. It intercepts the mutation and creates a proper new reference internally.</p>
                    <p><strong>deleteUser uses <code>return state.filter()</code></strong> — creates a new array, same pattern as useState. Both approaches work in Redux reducers.</p>

                    <h3>File 2: store.js — Create the Store</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`import { configureStore } from "@reduxjs/toolkit";`}<br />
                        {`import { usersData } from './usersSlice';`}<br /><br />
                        {`export const store = configureStore({`}<br />
                        {`    reducer: {`}<br />
                        {`        users: usersData.reducer`}<br />
                        {`    }`}<br />
                        {`});`}
                    </code>
                    <p><strong>What:</strong> Creates the central store and registers the users slice inside it.</p>
                    <p><strong>Key <code>"users"</code>:</strong> This becomes the path — <code>state.users</code>. When you call <code>useSelector(state =&gt; state.users)</code>, you're reading from this key.</p>
                    <p><strong>Multiple slices:</strong> If you add auth later, it's just <code>auth: authData.reducer</code> — another key in the same object.</p>

                    <h3>File 3: main.jsx — Connect Store to React</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`import { Provider } from 'react-redux';`}<br />
                        {`import { store } from './redux/store.js';`}<br /><br />
                        {`<Provider store={store}>`}<br />
                        {`    <BrowserRouter>`}<br />
                        {`        <App />`}<br />
                        {`    </BrowserRouter>`}<br />
                        {`</Provider>`}
                    </code>
                    <p><strong>What:</strong> Provider wraps the entire app, making the store accessible to every component.</p>
                    <p><strong>Same concept as:</strong> <code>ThemeContext.Provider value=&#123;theme&#125;</code> — but instead of one value, it provides the entire store.</p>
                    <p><strong>Provider from <code>react-redux</code></strong> — not from <code>@reduxjs/toolkit</code>. The bridge package connects Redux to React.</p>

                    <h3>File 4: ReduxTestPage.jsx — Use the Store</h3>
                    <code style={{ display: 'block', background: '#f5f5f5', padding: 12, margin: '8px 0', borderRadius: 4 }}>
                        {`import { useSelector, useDispatch } from 'react-redux';`}<br />
                        {`import { addUser, deleteUser } from '../redux/usersSlice';`}<br /><br />
                        {`const dispatch = useDispatch();`}<br />
                        {`const users = useSelector((state) => state.users);`}<br /><br />
                        {`// READ: users comes from the store, not useState`}<br />
                        {`// WRITE: dispatch(addUser({...})) sends action to reducer`}
                    </code>
                    <p><strong>useSelector:</strong> Reads <code>state.users</code> from the store. When store updates, this component re-renders — same as useState causing re-render, but the trigger comes from the store instead.</p>
                    <p><strong>useDispatch:</strong> Returns the dispatch function. <code>dispatch(addUser(&#123;...&#125;))</code> sends the data to the addUser reducer. The data arrives as <code>action.payload</code>.</p>

                    <h3>The Flow When "Add User" is Clicked</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Step</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>File</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>What Happens</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>1</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>ReduxTestPage.jsx</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>dispatch(addUser(&#123;id, name, email, role&#125;))</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>2</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>usersSlice.js</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>addUser reducer runs: <code>state.push(action.payload)</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>3</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Immer (internal)</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Creates new immutable state from the mutation</td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>4</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>store.js</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Store holds the updated <code>state.users</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>5</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>ReduxTestPage.jsx</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>useSelector</code> detects change → component re-renders → new user appears</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3>Compare: useState vs Redux for Same Task</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
                        <thead>
                            <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Action</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>useState</th>
                                <th style={{ padding: 8, border: '1px solid #ddd' }}>Redux</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Read users</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>const [users] = useState([])</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>useSelector(state =&gt; state.users)</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Add user</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>setUsers(prev =&gt; [...prev, user])</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>dispatch(addUser(user))</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Delete user</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>setUsers(prev =&gt; prev.filter(...))</code></td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}><code>dispatch(deleteUser(id))</code></td>
                            </tr>
                            <tr>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Survives navigation?</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>No — state dies on unmount</td>
                                <td style={{ padding: 8, border: '1px solid #ddd' }}>Yes — store persists</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            }
        </div>
    )
}
