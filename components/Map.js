// components/Map.js
import dynamic from 'next/dynamic';

const LeafletMap = dynamic(() => import('./LeafletMap'), { ssr: false });

export default function Map(props) {
  return <LeafletMap {...props} />;
}
