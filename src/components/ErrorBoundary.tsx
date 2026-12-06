import React from 'react';

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            height: '100vh',
            width: '100vw',
            background: '#1e1e1e',
            color: '#cccccc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            fontFamily: "var(--font-ui, 'Segoe UI', sans-serif)",
          }}
        >
          <div
            style={{
              maxWidth: 520,
              width: '100%',
              background: '#252526',
              border: '1px solid #3e3e42',
              borderLeft: '3px solid #f14c4c',
              borderRadius: 4,
              padding: 18,
            }}
          >
            <h2 style={{ margin: '0 0 8px', fontSize: 15, color: '#e8e8e8' }}>
              Unexpected UI Error
            </h2>
            <p style={{ margin: '0 0 12px', fontSize: 12.5, color: '#858585' }}>
              The interface encountered an unexpected error and recovered to prevent a blank window.
            </p>
            <pre
              className="mono selectable"
              style={{
                margin: '0 0 14px',
                padding: 10,
                background: '#181818',
                border: '1px solid #2b2b2b',
                borderRadius: 3,
                color: '#f79999',
                fontSize: 11.5,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {this.state.error.message || String(this.state.error)}
            </pre>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Reload Window
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
