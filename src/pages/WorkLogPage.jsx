export const WorkLogPage = () => {
    const logEntry = {
        background: '#f9f9f9',
        border: '1px solid #e0e0e0',
        borderLeft: '4px solid #0066cc',
        borderRadius: 4,
        padding: 16,
        marginBottom: 16,
    };
    const dateStyle = { fontSize: 13, color: '#888', marginBottom: 4 };
    const taskTitle = { fontSize: 15, fontWeight: 'bold', color: '#222', marginBottom: 8 };
    const tagStyle = (color) => ({
        display: 'inline-block',
        fontSize: 11,
        fontWeight: 'bold',
        padding: '2px 8px',
        borderRadius: 12,
        marginRight: 6,
        marginBottom: 8,
        background: color === 'blue' ? '#e3f2fd' : color === 'green' ? '#e8f5e9' : color === 'orange' ? '#fff3e0' : '#f3e5f5',
        color: color === 'blue' ? '#1565c0' : color === 'green' ? '#2e7d32' : color === 'orange' ? '#e65100' : '#7b1fa2',
    });

    return (
        <div style={{ maxWidth: 800 }}>
            <h1>Work Log</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>
                Daily/weekly log of tasks, fixes, features, and learnings. This feeds into resume updates.
            </p>

            {/* ========== HOW TO USE ========== */}
            <div style={{ background: '#f0f7ff', padding: 16, borderRadius: 4, borderLeft: '4px solid #0066cc', marginBottom: 32 }}>
                <strong>How to use this page:</strong>
                <ul style={{ marginTop: 8, lineHeight: 2 }}>
                    <li>Add a new entry at the top (latest first) whenever you complete a task or learn something</li>
                    <li>Include: what the task was, how you approached it, what you learned</li>
                    <li>Tag each entry: <span style={tagStyle('blue')}>FEATURE</span> <span style={tagStyle('green')}>BUG FIX</span> <span style={tagStyle('orange')}>DEBUGGING</span> <span style={tagStyle('purple')}>LEARNING</span></li>
                    <li>After a few months, we use these entries to build updated resume bullet points</li>
                </ul>
            </div>

            {/* ========================================== */}
            {/* ADD NEW ENTRIES BELOW — LATEST FIRST       */}
            {/* ========================================== */}

            <h2 style={{ borderBottom: '2px solid #0066cc', paddingBottom: 8, marginBottom: 16 }}>2026</h2>

            {/* ---------- December 2026 ---------- */}
            <h3 style={{ color: '#555', marginBottom: 12 }}>December</h3>

            <div style={logEntry}>
                <p style={dateStyle}>Dec 30, 2026</p>
                <p style={taskTitle}>React Concepts Learning App — Complete Setup</p>
                <span style={tagStyle('purple')}>LEARNING</span>
                <p style={{ lineHeight: 1.8 }}>
                    Built a full React learning app covering 7 hooks (useState, useEffect, useRef, useCallback,
                    useMemo, React.memo, useContext), React Router, Redux Toolkit, and 6 key concepts
                    (controlled/uncontrolled, keys, custom hooks, lifting state, lazy/suspense, HOC).
                    Each page has concept explanation, code walkthrough referencing UserManagementApp,
                    and an interview Answer section. Learned Redux Toolkit from scratch — createSlice,
                    configureStore, Provider, useSelector, useDispatch, and Immer's mutation rules.
                </p>
            </div>

            {/* TEMPLATE — copy this block for new entries:

            <div style={logEntry}>
                <p style={dateStyle}>Date here</p>
                <p style={taskTitle}>Task title here</p>
                <span style={tagStyle('blue')}>FEATURE</span>
                <p style={{ lineHeight: 1.8 }}>
                    What you worked on. How you approached it. What you learned.
                    Be specific — mention file names, API endpoints, components, error messages.
                    This detail is what makes resume bullets strong.
                </p>
            </div>

            */}
        </div>
    )
}
