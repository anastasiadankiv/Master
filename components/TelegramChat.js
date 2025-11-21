// components/TelegramChat.js
import { useState } from 'react';
import ChatSidebar from './ChatSidebar';
import ChatWindow from './ChatWindow';
import ChatInput from './ChatInput';

export default function TelegramChat({ user }) {
  const channels = ['General', 'Beverly Hills', 'Downtown LA', 'Santa Monica'];
  const [currentChannel, setCurrentChannel] = useState('General');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input) {
      setMessages([...messages, { user, text: input, channel: currentChannel, area: currentChannel }]);
      setInput('');
    }
  };

  return (
    <div className="flex h-[500px] border rounded-lg overflow-hidden">
      <ChatSidebar channels={channels} currentChannel={currentChannel} setCurrentChannel={setCurrentChannel} />
      <div className="flex-1 flex flex-col">
        <ChatWindow messages={messages.filter((m) => m.channel === currentChannel)} user={user} />
        <ChatInput input={input} setInput={setInput} sendMessage={sendMessage} />
      </div>
    </div>
  );
}
