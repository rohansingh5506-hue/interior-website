import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F3ED] text-[#252522] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#252522]/15 p-8">
            <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-2">
              XYZ
            </p>
            <h1 className="font-editorial text-3xl mb-3">
              We encountered an unexpected interruption.
            </h1>
            <p className="text-sm text-[#77736D] mb-6 break-words">
              {this.state.errorMessage || 'Please reload the page or return to the homepage.'}
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.href = '/';
              }}
              className="px-6 py-3 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors"
            >
              Return to XYZ Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
