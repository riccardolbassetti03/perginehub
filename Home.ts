'use client';

import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('events');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-6 shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight">📍 TrentoHub</h1>
          <button className="bg-white text-indigo-600 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
            Accedi / Registrati
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 mt-8">
        {/* Call to Action */}
        <section className="text-center mb-12">
          <h2 className="text-4xl font-extrabold mb-4">La tua città, a portata di click.</h2>
          <p className="text-lg text-gray-600 mb-6">Trova eventi, organizza partite, o cerca quella persona che hai visto oggi sul bus.</p>
          <div className="flex justify-center gap-4">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-indigo-700">
              + Crea Evento
            </button>
            <button className="bg-pink-500 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-pink-600">
              👁️ Invia uno Spotted
            </button>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-300 mb-8">
          <button 
            onClick={() => setActiveTab('events')}
            className={`flex-1 py-4 text-center font-bold text-lg ${activeTab === 'events' ? 'border-b-4 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-800'}`}
          >
            🎉 Prossimi Eventi
          </button>
          <button 
            onClick={() => setActiveTab('spotted')}
            className={`flex-1 py-4 text-center font-bold text-lg ${activeTab === 'spotted' ? 'border-b-4 border-pink-500 text-pink-500' : 'text-gray-500 hover:text-gray-800'}`}
          >
            👀 Spotted (Ultime 48h)
          </button>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'events' && (
            <div className="grid gap-6 md:grid-cols-2">
              {/* Event Card Example */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">Calcetto</span>
                <h3 className="text-xl font-bold mt-2">Mancano 2 per calcetto!</h3>
                <p className="text-gray-600 text-sm mt-1">🗓️ Stasera ore 20:30 • Centro Sportivo</p>
                <button className="mt-4 w-full bg-gray-100 text-gray-800 font-semibold py-2 rounded-lg hover:bg-gray-200">Partecipa</button>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-yellow-400 relative">
                <div className="absolute top-0 right-0 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">Sponsorizzato</div>
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">Discoteca</span>
                <h3 className="text-xl font-bold mt-2">Schiuma Party al Club X</h3>
                <p className="text-gray-600 text-sm mt-1">🗓️ Sabato ore 23:00 • Ingresso in lista</p>
                <button className="mt-4 w-full bg-purple-600 text-white font-semibold py-2 rounded-lg hover:bg-purple-700">Mettiti in Lista</button>
              </div>
            </div>
          )}

          {activeTab === 'spotted' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-pink-50 to-orange-50 p-6 rounded-xl border border-pink-100">
                <p className="text-gray-800 italic">"Spotted ragazzo con la felpa blu sul bus 5 alle 14:00. Scendevi in centro, ti ho sorriso ma poi sono scesa di fretta. Sei bellissimo!"</p>
                <p className="text-xs text-pink-500 font-bold mt-3">⏳ Scade tra 12 ore</p>
              </div>
              <div className="bg-gradient-to-r from-pink-50 to-orange-50 p-6 rounded-xl border border-pink-100">
                <p className="text-gray-800 italic">"Cerco la ragazza mora con gli occhiali che studiava al bar della piazza ieri pomeriggio. Mi hai prestato una penna."</p>
                <p className="text-xs text-pink-500 font-bold mt-3">⏳ Scade tra 36 ore</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}