import { Link } from 'react-router-dom';

const linkStyle = {
    display: 'block',
    padding: '8px 16px',
    color: '#333',
    textDecoration: 'none',
    borderRadius: 4,
    fontSize: 14,
};

const sectionTitle = {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
    padding: '16px 16px 8px',
    marginTop: 8,
};

export const Sidebar = () => {
    return (
        <div style={{
            width: 240,
            minHeight: '100vh',
            background: '#f5f5f5',
            borderRight: '1px solid #ddd',
            fontFamily: 'sans-serif',
            paddingTop: 16,
        }}>
            <h2 style={{ padding: '0 16px', margin: '0 0 16px', fontSize: 18, color: '#222' }}>
                React Concepts
            </h2>

            <div style={sectionTitle}>Basics of React</div>
            <Link to='/basics' style={linkStyle}>Introduction</Link>
            <Link to='/basics/router' style={linkStyle}>React Router</Link>

            <div style={sectionTitle}>Common Hooks</div>
            <Link to='/hooks/useState' style={linkStyle}>useState</Link>
            <Link to='/hooks/useEffect' style={linkStyle}>useEffect</Link>
            <Link to='/hooks/useRef' style={linkStyle}>useRef</Link>
            <Link to='/hooks/useCallback' style={linkStyle}>useCallback</Link>
            <Link to='/hooks/ReactMemo' style={linkStyle}>React.memo</Link>
            <Link to='/hooks/useMemo' style={linkStyle}>useMemo</Link>
            <Link to='/hooks/useContext' style={linkStyle}>useContext</Link>

            <div style={sectionTitle}>Key Concepts</div>
            <Link to='/concepts/controlled' style={linkStyle}>Controlled vs Uncontrolled</Link>
            <Link to='/concepts/keys' style={linkStyle}>Keys in Lists</Link>
            <Link to='/concepts/custom-hooks' style={linkStyle}>Custom Hooks</Link>
            <Link to='/concepts/lifting-state' style={linkStyle}>Lifting State Up</Link>
            <Link to='/concepts/lazy-suspense' style={linkStyle}>React.lazy + Suspense</Link>
            <Link to='/concepts/hoc' style={linkStyle}>Higher-Order Components</Link>

            <div style={sectionTitle}>Application</div>
            <Link to='/userManagementApp' style={linkStyle}>User Management App</Link>

            <div style={sectionTitle}>State Management</div>
            <Link to='/reduxTesting' style={linkStyle}>Redux Toolkit</Link>

            <div style={sectionTitle}>Career</div>
            <Link to='/resume' style={linkStyle}>Resume</Link>
            <Link to='/work-log' style={linkStyle}>Work Log</Link>
        </div>
    )
}
