import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import ListEmpComponent from "./components/ListEmpComponent";
import HeaderComponent from "./components/HeaderComponent";
import FooterComponent from "./components/FooterComponent";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeComponent from "./components/EmployeeComponent";

function App() {
  return (
    <>
      
      <BrowserRouter>
      <HeaderComponent />
        <Routes>
          <Route path="/" element={<ListEmpComponent />} />
          <Route path="/employees" element={<ListEmpComponent />} />\
          <Route path="/add-employee" element={<EmployeeComponent />} />
          <Route path="/update-employee/:id" element={<EmployeeComponent />} />
        </Routes>
        <FooterComponent />
      </BrowserRouter>
      
    </>
  );
}

export default App;
