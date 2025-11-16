import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormPage from "./components/FormPage";
import DisplayPage from "./components/DisplayPage";
import "./App.css"; 
export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<FormPage />} />
          <Route path="/display" element={<DisplayPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
