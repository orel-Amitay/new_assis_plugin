import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import { motion } from 'framer-motion';
import { Truck, MapPin, Navigation } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom truck icon
const truckIcon = L.divIcon({
  html: `<div style="
    width:28px;height:28px;
    background:#026EE7;
    border-radius:50%;
    border:2px solid white;
    box-shadow:0 2px 8px rgba(2,110,231,0.35);
    display:flex;align-items:center;justify-content:center;
    font-size:13px;
  ">🚚</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
  className: '',
});

// Custom destination icon
const destIcon = L.divIcon({
  html: `<div style="
    width:22px;height:22px;
    background:#F0F4F8;
    border-radius:50%;
    border:2px solid #026EE7;
    box-shadow:0 1px 4px rgba(0,0,0,0.12);
    display:flex;align-items:center;justify-content:center;
    font-size:11px;
  ">🏠</div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
  className: '',
});

// Animates the map to fit both markers
function FitBounds({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length >= 2) {
      map.fitBounds(positions, { padding: [30, 30] });
    }
  }, []);
  return null;
}

// Simulated route: courier starts ~2km from destination and moves toward it
const DEST = [32.0853, 34.7818]; // Tel Aviv center (destination)
const COURIER_ROUTE = [
  [32.0680, 34.7650],
  [32.0710, 34.7690],
  [32.0740, 34.7720],
  [32.0770, 34.7755],
  [32.0800, 34.7780],
  [32.0825, 34.7800],
  DEST,
];

export default function CourierMap() {
  const [courierIdx, setCourierIdx] = useState(2); // starts at step 2 of route (mid-way)
  const [eta, setEta] = useState(18);
  const intervalRef = useRef(null);

  // Simulate courier movement every 4 seconds
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCourierIdx(prev => {
        if (prev >= COURIER_ROUTE.length - 1) {
          clearInterval(intervalRef.current);
          return prev;
        }
        return prev + 1;
      });
      setEta(prev => Math.max(0, prev - 3));
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const courierPos = COURIER_ROUTE[courierIdx];
  const routeSoFar = COURIER_ROUTE.slice(0, courierIdx + 1);
  const routeAhead = COURIER_ROUTE.slice(courierIdx);
  const arrived = courierIdx >= COURIER_ROUTE.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl overflow-hidden font-['Inter',system-ui,-apple-system,sans-serif]"
      style={{ border: '1px solid #EBEBF0', marginTop: '8px' }}
    >
      {/* Map header */}
      <div className="flex items-center justify-between px-3 py-2 bg-white" style={{ borderBottom: '1px solid #EBEBF0' }}>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ backgroundColor: '#D9E6FB' }}>
            <Truck size={11} style={{ color: '#026EE7' }} />
          </div>
          <span className="text-[11px] font-medium" style={{ color: '#1F2937' }}>
            {arrived ? 'החבילה הגיעה! 🎉' : 'השליח בדרך אלייך'}
          </span>
        </div>
        {!arrived && (
          <div className="flex items-center gap-1">
            <span className="text-[10px]" style={{ color: '#9CA3AF' }}>זמן הגעה משוער:</span>
            <span className="text-[10px] font-semibold" style={{ color: '#026EE7' }}>{eta} דקות</span>
          </div>
        )}
      </div>

      {/* Leaflet Map */}
      <div style={{ height: '160px', width: '100%', direction: 'ltr' }}>
        <MapContainer
          center={courierPos}
          zoom={14}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
          scrollWheelZoom={false}
          dragging={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
          <FitBounds positions={[courierPos, DEST]} />

          {/* Route already traveled (faded) */}
          <Polyline positions={routeSoFar} color="#026EE7" opacity={0.2} weight={3} dashArray="5,5" />

          {/* Route ahead (solid) */}
          <Polyline positions={routeAhead} color="#026EE7" opacity={0.7} weight={3} />

          {/* Courier marker */}
          <Marker position={courierPos} icon={truckIcon} />

          {/* Destination marker */}
          <Marker position={DEST} icon={destIcon} />
        </MapContainer>
      </div>

      {/* Footer status bar */}
      <div className="px-3 py-1.5 bg-white flex items-center gap-2" style={{ borderTop: '1px solid #EBEBF0' }}>
        <Navigation size={10} style={{ color: '#026EE7', opacity: 0.7, flexShrink: 0 }} />
        <p className="text-[10px]" style={{ color: '#6B7280' }}>
          {arrived
            ? 'ההזמנה סופקה בהצלחה 😊'
            : `השליח נמצא במרחק ~${Math.max(1, COURIER_ROUTE.length - 1 - courierIdx)} תחנות מהיעד`}
        </p>
        {!arrived && (
          <span className="mr-auto flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#026EE7' }} />
            <span className="text-[9px]" style={{ color: '#026EE7' }}>עוקב בזמן אמת</span>
          </span>
        )}
      </div>
    </motion.div>
  );
}