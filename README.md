# Cosmic Event Tracker

A React application for tracking Near-Earth Objects (NEOs) using NASA's API with Supabase authentication.

## Features

- **User Authentication**: Supabase magic link authentication
- **Event Listing**: Display upcoming Near-Earth Objects grouped by date
- **Event Details**: Detailed modal view for each NEO
- **Filtering**: Toggle to show only potentially hazardous asteroids
- **Load More**: Incremental loading of additional date ranges
- **Responsive Design**: Mobile-friendly interface

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In your Supabase dashboard, go to Settings > API
3. Copy your project URL and anon key

### 3. Get NASA API Key

1. Visit [api.nasa.gov](https://api.nasa.gov)
2. Sign up for a free API key
3. You can use `DEMO_KEY` for testing, but get a personal key for production

### 4. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_NASA_API_KEY=your_nasa_api_key
```

### 5. Run the Application

```bash
npm run dev
```

## Usage

1. **Sign In**: Enter your email to receive a magic link
2. **Browse Events**: View upcoming Near-Earth Objects
3. **Filter**: Toggle to show only hazardous asteroids
4. **View Details**: Click on any event for detailed information
5. **Load More**: Click "Load More Events" to see additional dates

## API Integration

The app uses NASA's Near Earth Object Web Service (NeoWs):
- **Endpoint**: `https://api.nasa.gov/neo/rest/v1/feed`
- **Default Range**: Current date + 7 days
- **Data**: NEO name, diameter, hazard status, approach data

## Authentication

Uses Supabase Auth with magic link authentication:
- No password required
- Secure JWT tokens
- Automatic session management

## Project Structure

```
src/
├── components/
│   ├── Auth.jsx          # Authentication component
│   ├── EventList.jsx     # Main event listing
│   ├── EventDetail.jsx   # Event detail modal
│   └── Header.jsx        # App header with sign out
├── lib/
│   └── supabase.js       # Supabase client config
└── App.jsx               # Main app component
```

## Technologies Used

- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Supabase** - Authentication
- **NASA API** - NEO data source