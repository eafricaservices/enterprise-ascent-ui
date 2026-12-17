import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Shows a branded recovery screen instead of a blank page if a page crashes while rendering.
 * Also covers a failed page download after a new deploy (stale lazy-loaded chunk).
 */
class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="flex min-h-[100dvh] items-center justify-center bg-background px-6 text-center">
        <div className="max-w-md">
          <img src="/eafrica-logo-transparent.png" alt="E-Africa Services" className="mx-auto h-14 w-14" />
          <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">Something went wrong</h1>
          <p className="mt-3 text-muted-foreground">
            This page didn&apos;t load properly. Reloading usually fixes it. If it keeps happening, email{" "}
            <a href="mailto:info@eafricaservices.com" className="text-primary underline underline-offset-4">
              info@eafricaservices.com
            </a>
            .
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Reload page
            </button>
            <a
              href="/"
              className="rounded-xl border border-border px-6 py-3 font-semibold text-foreground transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Go home
            </a>
          </div>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
