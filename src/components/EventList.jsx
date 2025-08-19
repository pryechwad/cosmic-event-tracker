import { useState, useEffect } from 'react'
import { parse, format } from 'date-fns'
import EventDetail from './EventDetail'
import { dummyNeoData } from './DummyData'

const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'

export default function EventList() {
  const [events, setEvents] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [dateRange, setDateRange] = useState({ start: '', end: '' })
  const [showHazardousOnly, setShowHazardousOnly] = useState(false)

  const getDateRange = (days = 7) => {
    const today = new Date()
    const endDate = new Date(today)
    endDate.setDate(today.getDate() + days)
    
    return {
      start: today.toISOString().split('T')[0],
      end: endDate.toISOString().split('T')[0]
    }
  }

  const fetchEvents = async (startDate, endDate) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(
        `https://api.nasa.gov/neo/rest/v1/feed?start_date=${startDate}&end_date=${endDate}&api_key=${NASA_API_KEY}`
      )
      
      if (!response.ok) throw new Error('API unavailable, using demo data')
      
      const data = await response.json()
      setEvents(prev => ({ ...prev, ...data.near_earth_objects }))
    } catch (err) {
      console.log('Using dummy data:', err.message)
      setEvents(prev => ({ ...prev, ...dummyNeoData }))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const { start, end } = getDateRange()
    setDateRange({ start, end })
    fetchEvents(start, end)
  }, [])

  const loadMore = () => {
    const currentEnd = new Date(dateRange.end)
    const newStart = new Date(currentEnd)
    newStart.setDate(currentEnd.getDate() + 1)
    const newEnd = new Date(newStart)
    newEnd.setDate(newStart.getDate() + 6)
    
    const newRange = {
      start: newStart.toISOString().split('T')[0],
      end: newEnd.toISOString().split('T')[0]
    }
    
    setDateRange(prev => ({ ...prev, end: newRange.end }))
    fetchEvents(newRange.start, newRange.end)
  }

  const getAverageDiameter = (neo) => {
    const min = neo.estimated_diameter.kilometers.estimated_diameter_min
    const max = neo.estimated_diameter.kilometers.estimated_diameter_max
    return ((min + max) / 2).toFixed(2)
  }

  const filteredEvents = Object.entries(events).reduce((acc, [date, neos]) => {
    const filtered = neos.filter(neo => 
      !showHazardousOnly || neo.is_potentially_hazardous_asteroid
    )
    if (filtered.length > 0) acc[date] = filtered
    return acc
  }, {})

  if (loading && Object.keys(events).length === 0) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 text-lg">Error: {error}</div>
        <button 
          onClick={() => fetchEvents(dateRange.start, dateRange.end)}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 min-h-screen relative">
      {/* Enhanced space background */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-black" style={{
        backgroundImage: `radial-gradient(1px 1px at 20px 30px, #fff, transparent),
                         radial-gradient(2px 2px at 40px 70px, rgba(147,197,253,0.8), transparent),
                         radial-gradient(1px 1px at 90px 40px, rgba(196,181,253,0.6), transparent),
                         radial-gradient(3px 3px at 130px 80px, rgba(255,255,255,0.4), transparent),
                         radial-gradient(2px 2px at 160px 30px, rgba(147,197,253,0.5), transparent),
                         radial-gradient(1px 1px at 200px 120px, #fff, transparent)`,
        backgroundSize: '250px 200px',
        zIndex: -2
      }}></div>
      <div className="fixed inset-0 opacity-30" style={{
        background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.1) 0%, transparent 70%)',
        zIndex: -1
      }}></div>
      <div className="fixed top-20 left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="fixed bottom-20 right-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
      {/* Hero Section */}
      <div className="text-center mb-8 bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-600/50 text-white relative z-10">
        <div className="mb-4">
          <div className="inline-block p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full mb-4">
            <span className="text-4xl">🌌</span>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
          Near-Earth Objects Tracker
        </h1>
        <p className="text-gray-300 mb-4 text-lg">Real-time monitoring of asteroids approaching Earth</p>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <div className="bg-blue-500/20 border border-blue-400/30 px-4 py-2 rounded-full backdrop-blur-sm">
            <span className="text-blue-300">📊 Live NASA Data</span>
          </div>
          <div className="bg-green-500/20 border border-green-400/30 px-4 py-2 rounded-full backdrop-blur-sm">
            <span className="text-green-300">🔄 Auto-Updated</span>
          </div>
          <div className="bg-purple-500/20 border border-purple-400/30 px-4 py-2 rounded-full backdrop-blur-sm">
            <span className="text-purple-300">🎆 Real-time Alerts</span>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mb-6 bg-gray-800/80 backdrop-blur-sm rounded-xl p-4 border border-gray-600/50 relative z-10">
        <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-start mb-2">
          <button
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => {
              const today = new Date();
              const start = today.toISOString().split('T')[0];
              const end = start;
              setDateRange({ start, end });
              fetchEvents(start, end);
            }}
          >Today</button>
          <button
            className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
            onClick={() => {
              const today = new Date();
              const start = today.toISOString().split('T')[0];
              const endDate = new Date(today);
              endDate.setDate(today.getDate() + 6);
              const end = endDate.toISOString().split('T')[0];
              setDateRange({ start, end });
              fetchEvents(start, end);
            }}
          >This Week</button>
          <button
            className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
            onClick={() => {
              const today = new Date();
              const start = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-01';
              const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
              const end = endDate.toISOString().split('T')[0];
              setDateRange({ start, end });
              fetchEvents(start, end);
            }}
          >This Month</button>
          <div className="flex items-center gap-2">
            <label className="text-gray-200">Custom:</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={e => setDateRange(r => ({ ...r, start: e.target.value }))}
              className="px-2 py-1 rounded bg-gray-700 text-white border border-gray-500"
            />
            <span className="text-gray-200">to</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={e => setDateRange(r => ({ ...r, end: e.target.value }))}
              className="px-2 py-1 rounded bg-gray-700 text-white border border-gray-500"
            />
            <button
              className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
              onClick={() => {
                setEvents({}); // Clear previous events
                fetchEvents(dateRange.start, dateRange.end);
              }}
            >Go</button>
          </div>
        </div>
        <label className="flex items-center justify-center sm:justify-start mt-2">
          <input
            type="checkbox"
            checked={showHazardousOnly}
            onChange={(e) => setShowHazardousOnly(e.target.checked)}
            className="mr-3 h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
          />
          <span className="text-gray-200 font-medium">⚠️ Show only potentially hazardous asteroids</span>
        </label>
      </div>

      {Object.entries(filteredEvents).map(([date, neos]) => (
        <div key={date} className="mb-8">
          <div className="bg-gradient-to-r from-slate-800/60 via-gray-800/80 to-slate-800/60 backdrop-blur-md rounded-2xl p-6 mb-6 border border-gray-500/30 relative z-10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center">
              <span className="mr-4 text-3xl">📅</span>
              {(() => {
                // Use date-fns to reliably parse and format the date string
                try {
                  const dateObj = parse(date, 'yyyy-MM-dd', new Date());
                  return format(dateObj, 'EEEE, MMMM d, yyyy');
                } catch {
                  return date;
                }
              })()}
            </h2>
            <div className="flex items-center mt-2">
              <div className="bg-blue-500/20 border border-blue-400/30 px-3 py-1 rounded-full">
                <span className="text-blue-300 font-medium">{neos.length} object{neos.length !== 1 ? 's' : ''} detected</span>
              </div>
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {neos.map((neo) => (
              <div
                key={neo.id}
                onClick={() => setSelectedEvent(neo)}
                className={`p-5 rounded-2xl border cursor-pointer hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 relative z-10 ${
                  neo.is_potentially_hazardous_asteroid 
                    ? 'border-red-400/50 bg-gradient-to-br from-red-900/30 via-orange-900/20 to-red-800/30 shadow-red-500/30 hover:shadow-red-400/40' 
                    : 'border-blue-400/50 bg-gradient-to-br from-slate-800/40 via-blue-900/30 to-indigo-900/40 shadow-blue-500/30 hover:shadow-blue-400/40'
                } shadow-xl backdrop-blur-md`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-bold text-xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent leading-tight">{neo.name}</h3>
                  {neo.is_potentially_hazardous_asteroid && (
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg animate-pulse">
                      ⚠️ HAZARD
                    </div>
                  )}
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-blue-200 bg-blue-900/20 rounded-lg p-2">
                    <span className="mr-3 text-lg">📊</span>
                    <span className="font-medium">Diameter: ~{getAverageDiameter(neo)} km</span>
                  </div>
                  <div className="flex items-center text-purple-200 bg-purple-900/20 rounded-lg p-2">
                      <span className="mr-3 text-lg">🕰️</span>
                      <span className="font-medium">
                        {(() => {
                          const approach = neo.close_approach_data?.[0];
                          const dateStr = approach?.close_approach_date_full || approach?.close_approach_date;
                          if (!dateStr) return 'N/A';
                          // NASA sometimes returns 'YYYY-MMM-DD HH:mm', which Date() may not parse reliably
                          // Try to parse manually if Date() fails
                          let dateObj = new Date(dateStr);
                          if (isNaN(dateObj.getTime()) && /\d{4}-[A-Za-z]{3}-\d{2} \d{2}:\d{2}/.test(dateStr)) {
                            // Convert '2025-Jan-20 14:23' to '2025-01-20T14:23:00'
                            const parts = dateStr.match(/(\d{4})-([A-Za-z]{3})-(\d{2}) (\d{2}):(\d{2})/);
                            const months = {
                              Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
                              Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12'
                            };
                            if (parts) {
                              const [_, year, mon, day, hour, min] = parts;
                              const iso = `${year}-${months[mon]}-${day}T${hour}:${min}:00`;
                              dateObj = new Date(iso);
                            }
                          }
                          return isNaN(dateObj.getTime()) ? dateStr : dateObj.toLocaleString();
                        })()}
                      </span>
                  </div>
                  <div className="flex items-center text-green-200 bg-green-900/20 rounded-lg p-2">
                    <span className="mr-3 text-lg">🚀</span>
                    <span className="font-medium">
                      {parseFloat(neo.close_approach_data[0].relative_velocity.kilometers_per_hour).toLocaleString()} km/h
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-600/50">
                  <button className="w-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 text-blue-300 hover:text-white text-sm font-medium py-2 px-4 rounded-lg transition-all duration-300 border border-blue-400/30">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="text-center mt-8">
        <button
          onClick={loadMore}
          disabled={loading}
          className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:transform-none shadow-lg"
        >
          {loading ? (
            <span className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Loading cosmic data...
            </span>
          ) : (
            <span className="flex items-center">
              🚀 Load More Events
            </span>
          )}
        </button>
      </div>

      {selectedEvent && (
        <EventDetail 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
        />
      )}
    </div>
  )
}