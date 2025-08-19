import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import Auth from './components/Auth'
import Header from './components/Header'
import EventList from './components/EventList'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [demoMode, setDemoMode] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    }).catch(() => {
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (!session && !demoMode) {
    return <Auth onDemoMode={() => setDemoMode(true)} />
  }

  return (
    <div className="min-h-screen bg-gray-900 relative">
      {/* Starfield background */}
      <div className="fixed inset-0 bg-gray-900" style={{
        backgroundImage: `radial-gradient(1px 1px at 25px 25px, rgba(255,255,255,0.8), transparent),
                         radial-gradient(1px 1px at 75px 75px, rgba(255,255,255,0.6), transparent),
                         radial-gradient(2px 2px at 125px 25px, rgba(255,255,255,0.4), transparent),
                         radial-gradient(1px 1px at 175px 125px, rgba(255,255,255,0.7), transparent)`,
        backgroundSize: '200px 150px',
        zIndex: -1
      }}></div>
      <Header user={session?.user || { email: 'demo@cosmic.space' }} />
      <main>
        <EventList />
      </main>
    </div>
  )
}

export default App
