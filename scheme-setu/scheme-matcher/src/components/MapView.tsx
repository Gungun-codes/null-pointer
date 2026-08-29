"use client";

import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { healthLabel } from "@/lib/geo";
import type { Partner } from "@/lib/types";

// Fix default marker icons breaking under bundlers
const userIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:16px;height:16px;border-radius:50%;background:#1e7a5f;border:3px solid white;box-shadow:0 0 0 2px #1e7a5f;"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function partnerIcon(color: string) {
  return new L.DivIcon({
    className: "",
    html: `<div style="width:14px;height:14px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${color};border:2px solid white;"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 14],
  });
}

export default function MapView({
  center,
  partners,
}: {
  center: { lat: number; lng: number };
  partners: (Partner & { distance: number })[];
}) {
  const centerPos: [number, number] = [center.lat, center.lng];

  return (
    <MapContainer
      center={centerPos}
      zoom={11}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%", borderRadius: "1rem" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={centerPos} icon={userIcon}>
        <Popup>You are here</Popup>
      </Marker>
      <Circle
        center={centerPos}
        radius={5000}
        pathOptions={{ color: "#1e7a5f", fillOpacity: 0.05, weight: 1 }}
      />
      {partners.map((p) => {
        const h = healthLabel(p.health_score);
        const pos: [number, number] = [p.lat, p.lng];
        return (
          <Marker key={p.id} position={pos} icon={partnerIcon(h.color)}>
            <Popup>
              <strong>{p.name}</strong>
              <br />
              {p.type} · {p.distance.toFixed(1)} km away
              <br />
              <span style={{ color: h.color }}>{h.label}</span>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
