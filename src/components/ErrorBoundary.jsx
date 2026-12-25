import { Component } from 'react';

/**
 * Lightweight React ErrorBoundary.
 * Wraps any subtree so a render crash in children (e.g. CheckoutModal, ProductModal)
 * never blanks the entire app — it shows a friendly recovery UI instead.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unknown error' };
  }

  componentDidCatch(error, info) {
    // Log to console for debugging — harmless in production
    console.error('[Midnight Surprise] ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-rich/60 p-4">
          <div className="max-w-sm w-full bg-white rounded-lg shadow-2xl p-8 text-center border border-borderLight">
            <h2 className="font-serif text-lg font-semibold text-brand mb-2">Something went wrong</h2>
            <p className="text-sm text-muted mb-1">We hit an unexpected error.</p>
            <p className="text-xs text-muted/80 mb-6 font-mono break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                if (this.props.onReset) this.props.onReset();
              }}
              className="inline-flex h-10 items-center justify-center rounded-md bg-brand px-6 text-xs font-semibold uppercase tracking-wider text-white hover:bg-brand-hover transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
