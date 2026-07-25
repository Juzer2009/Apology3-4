import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./Landing.jsx";
import Route1 from "./Route1.jsx";
import Gym1 from "./Gym1.jsx";
import MemoryForest from "./MemoryForest.jsx";
import TeamMistake from "./TeamMistake.jsx";
import Letter from "./Letter.jsx";
import Final from "./Final.jsx";

function App() {
  return (
    <BrowserRouter>
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/route-1" element={<Route1 />} />
    <Route path="/gym-1" element={<Gym1 />} />
    <Route path="/memory-forest" element={<MemoryForest />} />
    <Route path="/team-mistake" element={<TeamMistake />} />
    <Route path="/letter" element={<Letter />} />
    <Route path="/final" element={<Final />} />
  </Routes>
</BrowserRouter>
  )
}
export default App;