import React from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Application-level error boundary that prevents full white-screen crashes.
 * Displays a themed fallback UI when any child component throws during rendering.
 *
 * Must be a class component — React does not support error boundaries via hooks.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Log for debugging — safe to leave in production since it's console.error
    console.error('[ErrorBoundary] Uncaught error:', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0d0f18',
            color: '#e0e6ed',
            fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
            padding: '2rem',
          }}
        >
          <div
            style={{
              maxWidth: '32rem',
              width: '100%',
              padding: '2rem',
              borderRadius: '0.75rem',
              border: '1px solid #1f2940',
              backgroundColor: '#121524',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '2rem',
                marginBottom: '1rem',
              }}
              aria-hidden="true"
            >
              ⚠️
            </div>
            <h1
              style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: '#ff0055',
                marginBottom: '0.75rem',
              }}
            >
              Something went wrong
            </h1>
            <p
              style={{
                fontSize: '0.75rem',
                color: '#9ca3af',
                lineHeight: 1.6,
                marginBottom: '1.5rem',
              }}
            >
              Something went wrong while rendering this page.
              {this.state.error && (
                <span
                  style={{
                    display: 'block',
                    marginTop: '0.5rem',
                    color: '#f87171',
                    fontStyle: 'italic',
                  }}
                >
                  {this.state.error.message}
                </span>
              )}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button
                onClick={this.handleReset}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #1f2940',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  color: '#00f0ff',
                  fontSize: '0.75rem',
                  fontFamily: 'inherit',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Try Again
              </button>
              <button
                onClick={this.handleReload}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '0.5rem',
                  border: 'none',
                  backgroundColor: '#00f0ff',
                  color: '#0d0f18',
                  fontSize: '0.75rem',
                  fontFamily: 'inherit',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
