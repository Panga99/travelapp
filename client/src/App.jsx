import React, { useEffect, useState } from 'react'
import TravelCard from './components/TravelCard'

export default function App(){
  const [travels, setTravels] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    fetch('http://localhost:5000/api/travels')
      .then(r=>r.json())
      .then(data=>{ setTravels(data); setLoading(false); })
      .catch(()=> setLoading(false))
  },[])

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Travel India — Highlights</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {travels.map(t => <TravelCard key={t.id} travel={t} />)}
          </div>
        )}
      </div>
    </div>
  )
}
