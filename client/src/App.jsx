// App
// Routes url paths for each page

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Customer from "./pages/Customer";
import Employee from "./pages/Employee";
import All from "./pages/All";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Header from "./components/Header";
import FooterCom from "./components/Footer";

export default function App() {
  return (
    <BrowserRouter>
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow">
        <Header />
      </div>

      <div className="pt-[125px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customer" element={<Customer />} />
          <Route path="/employee" element={<Employee />} />
          <Route path="/all" element={<All />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </div>

      <div className="fixed bottom-0 left-0 w-full z-40 bg-white shadow">
        <FooterCom />
      </div>
    </BrowserRouter>
  );
}
