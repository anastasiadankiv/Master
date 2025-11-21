import { useState } from 'react';

export default function Chat({ user, areas }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [selectedArea, setSelectedArea] = useState(areas[0]);
  const [currentChannel, setCurrentChannel] = useState('General');

  const channels = ['General', ...areas];

  const sendMessage = () => {
    if(input){
      setMessages([...messages, {user, text: input, area: selectedArea, channel: currentChannel}]);
      setInput('');
    }
  }

  return (
    <div className="flex gap-2 border rounded-lg overflow-hidden">
      <div className="w-1/4 border-r p-2 bg-gray-100">
        <h3 className="font-bold mb-2">Channels</h3>
        {channels.map(c => (
          <div key={c} onClick={()=>setCurrentChannel(c)}
            className={`p-2 rounded cursor-pointer ${currentChannel===c?'bg-blue-200':'hover:bg-gray-200'}`}>
            {c}
          </div>
        ))}
      </div>
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-gray-50">
          {messages.filter(m=>m.channel===currentChannel).map((m,i)=>(
            <div key={i} className={`p-2 rounded-lg ${m.user===user?'bg-blue-100 self-end':'bg-gray-200 self-start'}`}>
              <span className="font-bold">{m.user}: </span>{m.text}
              <div className="text-xs text-gray-500">{m.area}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 p-2 border-t">
          <select value={selectedArea} onChange={(e)=>setSelectedArea(e.target.value)} className="border rounded p-1">
            {areas.map(a=> <option key={a}>{a}</option>)}
          </select>
          <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Type a message..." className="flex-1 p-2 border rounded"/>
          <button onClick={sendMessage} className="bg-blue-500 text-white p-2 rounded">Send</button>
        </div>
      </div>
    </div>
  )
}
