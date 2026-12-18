import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

// Sits outside every provider, so its text is static English and Arabic and needs no i18n or storage.
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Athari crashed:', error.message, info.componentStack)
  }

  reset = () => {
    try {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith('athari.'))
        .forEach((k) => window.localStorage.removeItem(k))
    } catch {
      // Storage unavailable: reloading is all we can do.
    }
    window.location.hash = '#/'
    window.location.reload()
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="mx-auto max-w-md space-y-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p>The saved demo data in this browser may be damaged. Resetting it restores the sample data.</p>
        <h1 lang="ar" dir="rtl" className="text-2xl font-bold">حدث خطأ ما</h1>
        <p lang="ar" dir="rtl">قد تكون بيانات العرض المحفوظة في هذا المتصفح تالفة. تؤدي إعادة ضبطها إلى استعادة البيانات النموذجية.</p>
        <button type="button" onClick={this.reset} className="min-h-12 rounded-xl bg-palm-700 px-6 font-semibold text-white hover:bg-palm-800">
          Reset demo data and reload | إعادة ضبط البيانات وإعادة التحميل
        </button>
      </div>
    )
  }
}
