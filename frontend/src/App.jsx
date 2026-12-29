import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing/Landing";
import Workspace from "./pages/Workspace/Workspace";

function App() {
  return(
    <Routes>
      <Route
        path="/"
        element={<Landing />}
      />

      <Route
        path="/workspace"
        element={<Workspace />}
      />
    </Routes>
  );
}

export default App;
