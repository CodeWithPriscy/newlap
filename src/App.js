import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.webpack.css';
import 'leaflet-defaulticon-compatibility';

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex items-center justify-between">
      <div className="text-xl font-bold">CONNEXES</div>
      <ul className="flex space-x-6">
        <li><a href="/" className="hover:text-gray-300">Home</a></li>
        <li><a href="/incidents" className="hover:text-gray-300">Incidents</a></li>
        <li><a href="/solvers" className="hover:text-gray-300">Solvers</a></li>
        <li><a href="/logout" className="hover:text-gray-300">Logout</a></li>
      </ul>
      <div className="relative cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a1 1 0 10-2 0v1.083A6 6 0 006 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        <span className="absolute top-0 right-0 block w-2 h-2 bg-red-600 rounded-full"></span>
      </div>
    </nav>
  );
}

const containerStyle = {
  width: '100vw',
  height: 'calc(100vh - 64px)', // full height minus navbar height
};

const chennaiPosition = [13.0827, 80.2707]; // Chennai coordinates

function LiveMapView() {
  return (
    <MapContainer center={chennaiPosition} zoom={12} scrollWheelZoom={true} style={containerStyle}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={chennaiPosition}>
        <Popup>Chennai, India</Popup>
      </Marker>
    </MapContainer>
  );
}

function App() {
  return (
    <div>
      <Navbar />
      <LiveMapView />
    </div>
  );
}

export default App;
