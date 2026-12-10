import * as React from 'react'

// Shared client components may be imported in lightweight Node unit tests that
// stub only basic React hooks. Fall back gracefully when memo/lazy/Suspense are
// omitted by a test stub while using real React primitives in all runtimes.
export const memo = typeof React.memo === 'function' ? React.memo : (component => component)
export const lazy = typeof React.lazy === 'function' ? React.lazy : (() => () => null)
export const Suspense = React.Suspense ?? (({ children }) => children)
