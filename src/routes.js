import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Forget from "./forget";  

function Routebar() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forget" element={<Forget />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Routebar;
