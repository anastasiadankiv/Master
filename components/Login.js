export default function Login({ setLoggedIn, setUser, setArea, areas }) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
          <h2 className="text-2xl font-bold mb-6 text-center">Welcome</h2>
          <input 
            type="text" 
            placeholder="Your Name" 
            className="w-full mb-4 p-3 border rounded-lg"
            onChange={(e)=>setUser(e.target.value)}
          />
          <select onChange={(e)=>setArea(e.target.value)} className="w-full mb-4 p-3 border rounded-lg">
            <option value="">Select your area</option>
            {areas.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          <button 
            onClick={()=>setLoggedIn(true)}
            className="w-full bg-blue-500 text-white p-3 rounded-lg mb-4 hover:bg-blue-600 transition"
          >Login</button>
          <button className="w-full bg-green-500 text-white p-3 rounded-lg mb-4 hover:bg-green-600 transition">Register</button>
          <div className="flex justify-center gap-4 mt-4">
            <button className="bg-red-500 text-white p-2 rounded-lg">Google</button>
            <button className="bg-gray-800 text-white p-2 rounded-lg">iCloud</button>
          </div>
        </div>
      </div>
    )
  }
  