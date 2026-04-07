
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Addexpense from "./pages/Addexpense";
import Reports from "./pages/Reports";
import Generatereport from "./pages/Generatereport";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/add-expense" element={<Addexpense />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/reports/generate" element={<Generatereport />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
