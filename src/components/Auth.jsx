import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Auth({ onDemoMode }) {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) alert(error.message)
    else alert('Check your email for the login link!')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Space background with stars */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-slate-900 to-black">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(2px 2px at 20px 30px, #eee, transparent),
                           radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
                           radial-gradient(1px 1px at 90px 40px, #fff, transparent),
                           radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.6), transparent),
                           radial-gradient(2px 2px at 160px 30px, #ddd, transparent)`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 100px'
        }}></div>
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500 rounded-full opacity-10 blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 bg-purple-500 rounded-full opacity-15 blur-lg animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="mx-auto h-20 w-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mb-6">
              <span className="text-3xl">🌌</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">
              Cosmic Event Tracker
            </h2>
            <p className="text-blue-200 text-lg">
              Discover Near-Earth Objects in real-time
            </p>
          </div>

          {/* Features showcase */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-white font-semibold mb-4 text-center">What you'll discover:</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center text-blue-100">
                <span className="mr-3">🚀</span>
                <span>Real-time asteroid tracking</span>
              </div>
              <div className="flex items-center text-blue-100">
                <span className="mr-3">⚠️</span>
                <span>Potentially hazardous object alerts</span>
              </div>
              <div className="flex items-center text-blue-100">
                <span className="mr-3">📊</span>
                <span>Detailed orbital data & statistics</span>
              </div>
              <div className="flex items-center text-blue-100">
                <span className="mr-3">🌍</span>
                <span>Earth approach predictions</span>
              </div>
            </div>
          </div>

          {/* Auth form */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <form className="space-y-4" onSubmit={handleLogin}>
              <div>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg placeholder-blue-200 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
              >
                {loading ? 'Sending...' : '🚀 Launch Into Space'}
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <div className="text-blue-200 text-sm mb-2">or</div>
              <button
                onClick={onDemoMode}
                className="w-full py-2 px-4 bg-white/20 hover:bg-white/30 text-white font-medium rounded-lg transition-all duration-200 border border-white/30"
              >
                🌟 Try Demo Mode
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
              <div className="text-2xl font-bold text-white">2,847</div>
              <div className="text-xs text-blue-200">NEOs Tracked</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
              <div className="text-2xl font-bold text-white">156</div>
              <div className="text-xs text-blue-200">This Week</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
              <div className="text-2xl font-bold text-white">12</div>
              <div className="text-xs text-blue-200">Hazardous</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}