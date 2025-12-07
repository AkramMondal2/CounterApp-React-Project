import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  const textColor = count > 0 ? 'green' : (count < 0 ? "red" : "blue");
  return (
    <>
      <div className="text-red-500 text-5xl text-center mt-10 mb-8">Counter App</div>
      <div className="text-center">
        <h1 className="text-6xl mb-8" style={{ color: textColor }}>{count}</h1>
        <button className="bg-red-500 text-xl text-white rounded me-2  p-3" onClick={()=>setCount(count - 1)}>Decrease</button>
        <button className="bg-red-500 text-xl text-white rounded me-2 p-3" onClick={()=>setCount(0)}>Reset</button>
        <button className="bg-red-500 text-xl text-white rounded me-2 p-3" onClick={()=>setCount(count + 1)}>Increase</button>
      </div>
    </>
  );
}

export default App
