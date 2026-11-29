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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-w-sm w-full bg-white rounded-2xl shadow-2xl p-8 text-center border border-rose-100">
            <div className="text-4xl mb-3">😕</div>
            <h2 className="text-lg font-bold text-[#C8102E] mb-2">Something went wrong</h2>
            <p className="text-sm text-[#555] mb-1">We hit an unexpected error.</p>
            <p className="text-xs text-[#888] mb-6 font-mono break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                if (this.props.onReset) this.props.onReset();
              }}
              className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#C8102E] px-6 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#A00D25] transition-colors"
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
