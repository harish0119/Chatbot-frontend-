// src/App.jsx
import React from 'react'
import { useAuthenticationStatus } from '@nhost/react'
import AuthPage from './Auth'

export default function App() {
  const { isAuthenticated, isLoading } = useAuthenticationStatus()

  if (isLoading) return <div>Loading…</div>
  if (!isAuthenticated) return <AuthPage />

  return (
    <div style={{ padding: 24 }}>
      <h1>🚀 Chatbot App</h1>
      <p>You are signed in.</p>
      {/* Next: add chat list / messages here */}
    </div>
  )
}
