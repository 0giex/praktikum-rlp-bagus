// src/App.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import StatusCard from './components/StatusCard';
import './index.css';

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [sensors, setSensors] = useState([]);
  const [light, setLight] = useState({ isOn: false, brightness: 0 });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  // 1. Detektor Status Jaringan Offline/Online
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // 2. Fetch Data dari BFF NestJS (Dipisah agar tidak saling menggagalkan)
  useEffect(() => {
    const fetchApiData = async () => {
      let errors = [];

      try {
        const sensorResponse = await axios.get(
          'http://localhost:3000/sensor/web/analytics'
        );
        setSensors(sensorResponse.data);
      } catch (error) {
        console.error('Gagal mengambil data sensor:', error);
        errors.push(`Sensor API: ${error.message}`);
      }

      try {
        const lightResponse = await axios.get(
          'http://localhost:3000/light-control/web'
        );
        setLight(lightResponse.data);
      } catch (error) {
        console.error('Gagal mengambil data lampu:', error);
        errors.push(`Light API: ${error.message}`);
      }

      if (errors.length > 0) {
        setErrorMsg(errors.join(' | '));
      } else {
        setErrorMsg(null);
      }

      setLoading(false);
    };

    fetchApiData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-tech-bg flex items-center justify-center font-bold">
        Menghubungkan ke BFF Node.js...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tech-bg p-safe-area font-sans text-slate-900">
      {/* Notifikasi Offline */}
      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 bg-red-600 text-white p-2 text-center z-50 animate-bounce">
          Anda sedang offline. Menampilkan data cadangan lokal.
        </div>
      )}

      {/* Notifikasi Error Koneksi API (Jika ada) */}
      {errorMsg && (
        <div className="max-w-5xl mx-auto mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-xs font-semibold">
          Koneksi BFF Bermasalah ({errorMsg}). Pastikan server NestJS (port 3000) aktif.
        </div>
      )}

      {/* Header */}
      <header className="max-w-5xl mx-auto mb-8">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-tighter">
              SensorNodes <span className="text-tech-primary">Controller</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">
              BFF Connected & Active
            </p>
          </div>
        </div>
      </header>

      {/* Tugas Praktikum: Status Kendali Lampu Pintar */}
      <section className="max-w-5xl mx-auto mb-6">
        <StatusCard
          label="SMART LAMP CONTROLLER"
          value={light.brightness}
          unit="%"
          status={light.isOn ? 'OK' : 'DANGER'}
          isCompact={false}
        />
      </section>

      {/* Grid Dashboard Menggunakan Data API */}
      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.isArray(sensors) &&
          sensors.map((sensor) => (
            <StatusCard
              key={sensor.id}
              label={sensor.deviceName}
              value={sensor.reading.current}
              unit={sensor.reading.unit}
              status={sensor.reading.isOptimal ? 'OK' : 'DANGER'}
              isCompact={false}
            />
          ))}
      </main>

      {/* Footer / Status Bar */}
      <footer className="max-w-5xl mx-auto mt-12 opacity-50 text-center">
        <br />
        <p className="text-[10px] font-medium italic">
          BFF Node.js Connected System Version 2.0.4
        </p>
      </footer>
    </div>
  );
}

export default App;