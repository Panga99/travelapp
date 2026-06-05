import React from 'react'

export default function TravelCard({ travel }){
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <img src={travel.image} alt={travel.name} className="w-full h-40 object-cover rounded-md mb-3" />
      <h2 className="text-xl font-semibold">{travel.name}</h2>
      <p className="text-sm text-slate-500">{travel.location}</p>
      <p className="mt-2 text-sm text-slate-700">{travel.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm text-slate-600">${travel.price} per person</div>
        <button className="bg-indigo-600 text-white px-3 py-1 rounded">Book</button>
      </div>
    </div>
  )
}
