import { useState } from 'react';
import Map from '../components/Map';
import TelegramChat from '../components/TelegramChat';

export default function Home() {
  const [user, setUser] = useState('User1');

  return (
    <div className="min-h-screen p-4 bg-gradient-to-r from-blue-400 to-purple-500 flex flex-col md:flex-row gap-4">
      <div className="flex-1">
        <Map userLocation={[34.0522, -118.2437]} />
      </div>
      <div className="flex-1 flex flex-col gap-4">
        <TelegramChat user={user} />
      </div>
    </div>
  );
}
