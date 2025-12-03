import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ItemsList from "./pages/ItemsList";
import ItemDetails from "./pages/ItemDetails";

function App() {
  return (
    <BrowserRouter>
      <div style={styles.page}>
        
        <Navbar />

        <div style={styles.content}>
          <Routes>
            <Route path="/" element={<ItemsList />} />
            <Route path="/item/:id" element={<ItemDetails />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    color: "#f1f5f9",
    fontFamily: "system-ui"
  },
  content: {
    maxWidth: "900px",
    margin: "0 auto"
  }
};

export default App;
