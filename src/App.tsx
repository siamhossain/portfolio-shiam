import React from 'react';
import './App.css';
import './Static/StyleSheets/fonts.css';
import './Static/StyleSheets/theme.css';
import Home from "./Pages/Home/Home";


import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Home />} />
              {/* Blog pages only hold placeholder posts. Re-enable when real posts exist:
              <Route path="/blog_list" element={<BlogList />} />
              <Route path="/blog_details" element={<BlogDetails />} /> */}
              <Route path="*" element={<Home />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;
