import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./Componets/Homepage";
import Adoption from "./Componets/Adoptionpage";
import Seller from "./Componets/Sellerpage";
import Login from "./Componets/Loginpage";
import Signup from "./Componets/Signuppage";
import PetDetails from "./Componets/Petdetails";
import About from "./Componets/About";
import Contact from "./Componets/Contact";
import Admin from "./Componets/Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/adoption" element={<Adoption />} />
        <Route path="/pet/:id" element={<PetDetails />} />
        <Route path="/seller" element={<Seller />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
