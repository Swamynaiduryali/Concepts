export const ResumePage = () => {
    const sectionStyle = { marginBottom: 32 };
    const h2Style = { borderBottom: '2px solid #0066cc', paddingBottom: 8, marginBottom: 16 };
    const bulletStyle = { lineHeight: 2, paddingLeft: 0 };
    const subHeading = { fontSize: 15, fontWeight: 'bold', color: '#333', marginBottom: 8 };

    return (
        <div style={{ maxWidth: 800 }}>
            {/* HEADER */}
            <div style={{ marginBottom: 24 }}>
                <h1 style={{ marginBottom: 4 }}>RYALI SWAMY NAIDU</h1>
                <p style={{ fontSize: 16, fontWeight: 'bold', color: '#0066cc', marginBottom: 8 }}>
                    Full Stack Developer (React.js | Node.js | MySQL)
                </p>
                <p style={{ color: '#666', fontSize: 14 }}>
                    Kakinada, Andhra Pradesh, India | +91 9182523900 | swamynaidu1743@gmail.com
                </p>
            </div>

            {/* PROFESSIONAL SUMMARY */}
            <div style={sectionStyle}>
                <h2 style={h2Style}>Professional Summary</h2>
                <p style={{ lineHeight: 1.8 }}>
                    Software Engineer with 3.4+ years of IT experience, currently working as a Full Stack Developer on a
                    fintech payment gateway platform that processes transactions across 8+ payment gateways. Started in
                    backend SAP development (ABAP, OData, REST integrations) before moving to React and Node.js.
                    Proficient in React, Node.js, Express and MySQL (Sequelize). Experienced in fixing security
                    vulnerabilities (IDOR, broken access control, privilege escalation), building features from database
                    schema to production UI, and debugging across multi-layer systems.
                </p>
            </div>

            {/* TECHNICAL SKILLS */}
            <div style={sectionStyle}>
                <h2 style={h2Style}>Technical Skills</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                        <tr>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd', fontWeight: 'bold', width: 100, verticalAlign: 'top' }}>Frontend</td>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd' }}>React 18, Redux Toolkit, Material-UI (MUI v5), Vite, Axios, React Router, React Hook Form, HTML5, CSS3, JavaScript (ES6+)</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd', fontWeight: 'bold', verticalAlign: 'top' }}>Backend</td>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd' }}>Node.js, Express.js, Sequelize ORM, REST API design, JWT authentication, Joi validation</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd', fontWeight: 'bold', verticalAlign: 'top' }}>Database</td>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd' }}>MySQL, database migrations, raw SQL</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd', fontWeight: 'bold', verticalAlign: 'top' }}>Tools</td>
                            <td style={{ padding: '8px 12px', border: '1px solid #ddd' }}>Git, Postman, VS Code Debugger, Chrome DevTools, Datadog, AI-assisted development (Claude Enterprise)</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* PROFESSIONAL EXPERIENCE */}
            <div style={sectionStyle}>
                <h2 style={h2Style}>Professional Experience</h2>
                <div style={{ marginBottom: 8 }}>
                    <p style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 2 }}>Utilli Pvt. Ltd.</p>
                    <p style={{ color: '#555', marginBottom: 2 }}>Associate Software Engineer – Level 2 | Jul 2023 – Present</p>
                    <p style={{ color: '#0066cc', fontStyle: 'italic', marginBottom: 12 }}>Full Stack Developer, TilliPay GPS (Gateway Payment System)</p>
                </div>
                <p style={{ lineHeight: 1.8, marginBottom: 16 }}>
                    Enterprise fintech platform covering merchant onboarding, multi-gateway payment processing,
                    compliance (KYC/KYB) and settlement across 8+ gateways (Stripe, Paymentus, Fiserv, MerchantE,
                    Nuvei and others). Work spans backend APIs and the Customer Portal, Admin Portal and Smart Payment Page.
                </p>

                <ul style={bulletStyle}>
                    <li style={{ marginBottom: 12 }}>
                        <strong>Callback Logs module (end to end):</strong> built the webhook callback logs feature, with a
                        Joi-validated POST API, a 17-column data table with pagination, filtering and JSON rendering, and a
                        Resend/Recall action that re-triggers stored payloads with response tracking and attempt counts.
                        Added VIEW/EDIT role-based permissions with ContextAPI.
                    </li>
                    <li style={{ marginBottom: 12 }}>
                        <strong>ERP URL configuration:</strong> built a Sequelize model, migration, validated CRUD APIs and an
                        admin UI with call-type-based fields.
                    </li>
                    <li style={{ marginBottom: 12 }}>
                        <strong>Payment reversal emails:</strong> implemented email triggers across two reversal and refund API
                        flows covering all gateways, and fixed void handler data extraction.
                    </li>
                    <li style={{ marginBottom: 12 }}>
                        <strong>Security remediation (QRC audit):</strong> audited Customer Portal pages and fixed IDOR issues
                        across 30+ APIs using centralized authorization helpers (user, merchant and account ownership checks).
                    </li>
                    <li style={{ marginBottom: 12 }}>
                        <strong>Access control:</strong> fixed 8 broken access control and privilege escalation findings, including
                        blocking VIEW-only admin roles from write APIs and preventing role escalation at registration. Added
                        permission guards for direct URL access. Tested on QA and Staging.
                    </li>
                    <li style={{ marginBottom: 12 }}>
                        <strong>Debugging:</strong> traced an empty roles dropdown to a missing parent_account lookup and stale
                        records, fixed with a JOIN. Debugged Paymentus saved cards across 4 layers (React, Node.js, Java
                        payment engine, vault and gateway), resolving an ID mismatch behind payment failures.
                    </li>
                    <li style={{ marginBottom: 12 }}>
                        Authored API documentation for 12 customer-facing endpoints. Added address validation to the Smart
                        Payment Page, fixed timezone display issues and a JWT payload bug, and supported Dev, QA and Staging
                        deployments.
                    </li>
                    <li style={{ marginBottom: 12 }}>
                        <strong>Earlier in the role:</strong> built SAP Gateway OData V2/V4 services and a reusable SAP-to-BTP
                        REST integration framework, which gave me a strong backend and API foundation.
                    </li>
                </ul>
            </div>

            {/* EDUCATION */}
            <div style={sectionStyle}>
                <h2 style={h2Style}>Education</h2>
                <p><strong>B.Tech, Electronics and Communication Engineering</strong></p>
                <p style={{ color: '#555' }}>Adikavi Nannaya University | 2023 | CGPA 8.5</p>
            </div>

            {/* LANGUAGES */}
            <div style={sectionStyle}>
                <h2 style={h2Style}>Languages</h2>
                <p>English, Telugu</p>
            </div>
        </div>
    )
}
