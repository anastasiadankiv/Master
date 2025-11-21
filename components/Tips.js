const tipsData = {
  "Beverly Hills": "Move to open space, avoid tall buildings.",
  "Pasadena": "Check for gas leaks and stay indoors if safe.",
  "Santa Monica": "Head to higher ground, avoid coastlines.",
  "Downtown LA": "Follow evacuation routes, stay calm.",
  "Glendale": "Stay away from tall structures.",
  "Malibu": "Move inland if near coast.",
  "Westwood": "Secure heavy furniture and stay safe.",
  "Culver City": "Check local alerts.",
  "Burbank": "Avoid roads if aftershocks occur.",
  "East LA": "Follow official emergency guidelines.",
  "West Hollywood": "Stay calm and indoors.",
  "Hawthorne": "Move to open spaces.",
  "Echo Park": "Be cautious of falling debris.",
  "Montebello": "Check your surroundings.",
  "Venice": "Move away from coastlines.",
  "Woodland Hills": "Stay safe indoors.",
  "Griffith Park / Los Feliz": "Avoid hiking areas until safe."
};

export default function Tips({ area }) {
  return (
    <div className="border p-4 rounded-lg bg-yellow-50 mt-2 font-sans">
      <h3 className="text-lg font-semibold mb-2">Safety Tips</h3>
      <p className="text-gray-700 font-medium leading-relaxed">
        {tipsData[area] || "Stay safe and follow official instructions."}
      </p>
    </div>
  )
}
