"""
Custom CSS styles for the Streamlit Emergency Response Prompt Assistant application.
"""

MAIN_CSS = """
<style>
/* Main App Header */
.main-header {
    background: linear-gradient(135deg, #0d233a 0%, #1e456e 100%);
    color: #ffffff;
    padding: 24px 30px;
    border-radius: 12px;
    margin-bottom: 24px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    border-left: 6px solid #e63946;
}

.main-header h1 {
    color: #ffffff !important;
    font-weight: 700;
    margin: 0 0 8px 0;
    font-size: 2.1rem;
    display: flex;
    align-items: center;
    gap: 12px;
}

.main-header p {
    color: #cbd5e1;
    margin: 0;
    font-size: 1.05rem;
}

/* Educational Disclaimer Banner */
.disclaimer-banner {
    background-color: #fff3cd;
    border: 1px solid #ffeeba;
    border-left: 5px solid #ffc107;
    color: #856404;
    padding: 12px 18px;
    border-radius: 8px;
    font-size: 0.95rem;
    margin-bottom: 20px;
    font-weight: 500;
}

/* Professional Review Required Card */
.safety-warning-card {
    background: #fff5f5;
    border: 2px solid #feb2b2;
    border-left: 6px solid #e53e3e;
    color: #9b2c2c;
    padding: 16px;
    border-radius: 8px;
    font-weight: 600;
    margin-top: 20px;
    font-size: 0.98rem;
}

/* Technique Cards */
.technique-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 18px;
    margin-bottom: 16px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.03);
    transition: all 0.2s ease-in-out;
}

.technique-card:hover {
    border-color: #3182ce;
    box-shadow: 0 4px 12px rgba(49,130,206,0.1);
}

.technique-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: #1a202c;
    margin-bottom: 6px;
}

.technique-badge {
    display: inline-block;
    background: #ebf8ff;
    color: #2b6cb0;
    font-size: 0.78rem;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 4px;
    margin-bottom: 10px;
}

/* Priority Badges */
.badge-critical {
    background-color: #ffe3e3;
    color: #c92a2a;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 4px;
}

.badge-high {
    background-color: #fff4e6;
    color: #d9480f;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 4px;
}

.badge-lower {
    background-color: #ebfbee;
    color: #2b8a3e;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 4px;
}

/* Comparison Metric Box */
.metric-box {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    padding: 14px;
    border-radius: 8px;
    text-align: center;
}

.metric-title {
    font-size: 0.85rem;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.metric-value {
    font-size: 1.25rem;
    font-weight: 700;
    color: #0f172a;
}

/* Code Prompt Block */
.prompt-box {
    background-color: #1e293b;
    color: #f8fafc;
    padding: 16px;
    border-radius: 8px;
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    white-space: pre-wrap;
    border-left: 4px solid #38bdf8;
    max-height: 400px;
    overflow-y: auto;
}

</style>
"""

def inject_styles():
    return MAIN_CSS
