import React from "react";
import PostList from "./components/PostList";

function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-blue-600 text-white py-5 shadow-md">
        <h1 className="text-center text-2xl font-bold">Post Viewer</h1>
      </header>
      <main>
        <PostList />
      </main>
    </div>
  );
}

export default App;
