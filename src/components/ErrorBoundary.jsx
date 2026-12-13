import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.error('Wedding invitation render error:', error)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#3D0614] text-[#FBF6EE] px-6 text-center">
          <div className="max-w-md rounded-2xl border border-[#C89B3C]/60 bg-[#25030C] p-8 shadow-2xl">
            <p className="font-heading text-xs uppercase tracking-[0.22em] text-[#F3D98B]">
              Shree Ganeshaya Namaha
            </p>
            <h1 className="mt-3 font-display text-2xl font-bold text-[#FFF1B8]">
              Ravinder ❤️ Sravanthi
            </h1>
            <p className="mt-3 font-serif italic text-lg text-[#F4E3B2]">
              Saturday, 19 December 2026 • Muhurtham: 10:30 AM
            </p>
            <p className="mt-2 text-sm text-[#F7D9DC]/90">
              S.L.N. Function Hall, Beside Kasthurba School, Jangaon Road, Palakurthy, Telangana.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full border border-[#E6C36A] bg-[#6B0F24] px-6 py-2.5 text-xs font-heading uppercase tracking-[0.15em] text-[#FFF1B8] cursor-pointer"
            >
              Reload Invitation
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
