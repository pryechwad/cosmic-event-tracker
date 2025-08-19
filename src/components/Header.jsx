import { supabase } from '../lib/supabase'

export default function Header({ user }) {
  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.reload()
  }

  return (
    <header className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-xl">🌌</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold">Cosmic Event Tracker</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-sm bg-white/10 px-3 py-1 rounded-full">
              <span className="text-blue-200">👨‍🚀</span>
              <span className="ml-1">{user?.email}</span>
            </div>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition-all duration-200 border border-white/30"
            >
              🚀 Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}