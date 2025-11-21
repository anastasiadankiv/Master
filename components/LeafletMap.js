// components/LeafletMap.js
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const quakeData = [
  { lat: 34.09, lng: -118.36, magnitude: 3.2, area: 'Beverly Hills' },
  { lat: 34.05, lng: -118.25, magnitude: 2.8, area: 'Downtown LA' },
  { lat: 34.02, lng: -118.41, magnitude: 4.1, area: 'Santa Monica' }
];

export default function LeafletMap({ userLocation = [34.0522, -118.2437] }) {
  return (
    <MapContainer center={userLocation} zoom={11} style={{ height: '600px', width: '100%' }}>
      {/* Супутниковий шар */}
      <TileLayer
        url="https://{s}.sat.owm.io/sql/{z}/{x}/{y}?appid=YOUR_API_KEY" // приклад, можна OpenStreetMap satellite
        attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
      />

      {/* Твоя локація */}
      <Marker position={userLocation}>
        <Popup>Your location</Popup>
      </Marker>

      {/* Бульбашки землетрусів */}
      {quakeData.map((q, i) => (
        <CircleMarker
          key={i}
          center={[q.lat, q.lng]}
          radius={q.magnitude * 2}
          color="red"
          fillColor="red"
          fillOpacity={0.5}
        >
          <Popup>{q.area} - Magnitude: {q.magnitude}</Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
