import './Map.css';

export const Map = ({ lat = 55.0302, lon = 82.9204, zoom = 0.05 }) => {
  const bbox = `${lon - zoom},${lat - zoom},${lon + zoom},${lat + zoom}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;

  return (
    <div className="ui-map">
      <iframe title="map" src={src} loading="lazy" />
    </div>
  );
};
