import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import ProjectDetail from "./components/ProjectDetail";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
    </div>
  );
}

export default App;
