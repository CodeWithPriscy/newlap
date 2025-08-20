import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.webpack.css';
import 'leaflet-defaulticon-compatibility';

const position = [13.0827, 80.2707]; // Latitude and Longitude for Chennai

function LiveMapView() {
  return (
    <MapContainer center={position} zoom={12} scrollWheelZoom={true} className="leaflet-container">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>Chennai, India</Popup>
      </Marker>
    </MapContainer>
  );
}

export default LiveMapView;
