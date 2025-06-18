import { useState } from "react";

import viteLogo from "/vite.svg";

function App() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="flex items-center gap-4 mb-8">
          <a
            href="https://vitejs.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={viteLogo} className="h-24" alt="Vite logo" />
          </a>
        </div>
        <h1 className="text-4xl font-bold mb-4">Welcome to Paradise Nursery</h1>
      </div>
    </>
  );
}

export default App;
