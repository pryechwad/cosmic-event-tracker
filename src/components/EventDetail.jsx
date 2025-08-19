export default function EventDetail({ event, onClose }) {
  if (!event) return null

  const getAverageDiameter = (neo) => {
    const min = neo.estimated_diameter.kilometers.estimated_diameter_min
    const max = neo.estimated_diameter.kilometers.estimated_diameter_max
    return ((min + max) / 2).toFixed(2)
  }

  const approach = event.close_approach_data[0]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-900">{event.name}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>

          {event.is_potentially_hazardous_asteroid && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              <strong>⚠️ Potentially Hazardous Asteroid</strong>
            </div>
          )}

          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Basic Information</h3>
                <div className="space-y-2 text-sm">
                  <div><strong>NEO Reference ID:</strong> {event.neo_reference_id}</div>
                  <div><strong>Average Diameter:</strong> {getAverageDiameter(event)} km</div>
                  <div>
                    <strong>Diameter Range:</strong> {' '}
                    {event.estimated_diameter.kilometers.estimated_diameter_min.toFixed(2)} - {' '}
                    {event.estimated_diameter.kilometers.estimated_diameter_max.toFixed(2)} km
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Close Approach Data</h3>
                <div className="space-y-2 text-sm">
                  <div><strong>Date:</strong> {new Date(approach.close_approach_date_full).toLocaleString()}</div>
                  <div><strong>Velocity:</strong> {parseFloat(approach.relative_velocity.kilometers_per_hour).toLocaleString()} km/h</div>
                  <div><strong>Miss Distance:</strong> {parseFloat(approach.miss_distance.kilometers).toLocaleString()} km</div>
                  <div><strong>Orbiting Body:</strong> {approach.orbiting_body}</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Additional Details</h3>
              <div className="space-y-2 text-sm">
                <div><strong>Absolute Magnitude:</strong> {event.absolute_magnitude_h}</div>
                <div>
                  <strong>NASA JPL URL:</strong>{' '}
                  <a 
                    href={event.nasa_jpl_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 underline"
                  >
                    View on NASA JPL
                  </a>
                </div>
              </div>
            </div>

            {event.orbital_data && (
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Orbital Data</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div><strong>Orbit ID:</strong> {event.orbital_data.orbit_id}</div>
                  <div><strong>Orbit Determination Date:</strong> {event.orbital_data.orbit_determination_date}</div>
                  <div><strong>Orbit Uncertainty:</strong> {event.orbital_data.orbit_uncertainty}</div>
                  <div><strong>Minimum Orbit Intersection:</strong> {event.orbital_data.minimum_orbit_intersection}</div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}