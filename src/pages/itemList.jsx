import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getItems } from "../services/api";
import Loading from "../components/Loading";
import ErrorBox from "../components/ErrorBox";

export default function ItemsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getItems()
      .then(data => {
        const list = Array.isArray(data) ? data : (data && data.items) ? data.items : [];
        setItems(list);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Összes item</h1>

      <ErrorBox message={error} />
      {loading ? (
        <Loading />
      ) : (
        <div style={styles.grid}>
          {(items || []).map(item => (
            <div key={item.id} style={styles.card}>
              <h3 style={styles.cardTitle}>Item #{item.id}</h3>

              <pre style={styles.preview}>
                {JSON.stringify(item, null, 2).slice(0, 120)}...
              </pre>  
              <Link to={`/item/${item.id}`} style={styles.button}>

                Részletek →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}




// --------- STYLES ---------
const styles = {
  container: {
    padding: "20px"
  },

  title: {
    marginBottom: "20px",
    color: "#e2e8f0"
  },

  grid: {
    display: "grid",
    gap: "16px",

    // RESPONSIVE GRID
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))"
    /*
      Mit jelent ez?
      - minden kártya minimum 220px széles
      - ha van hely, nő
      - auto-fill → automatikusan tölti ki a sort
    */
  },

  card: {
    background: "#1e293b",
    borderRadius: "12px",
    padding: "16px",
    border: "1px solid #334155",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    transition: "0.2s",
  },

  cardTitle: {
    margin: 0,
    color: "white",
    fontSize: "18px"
  },

  preview: {
    background: "#0f172a",
    color: "#94a3b8",
    fontSize: "12px",
    padding: "10px",
    borderRadius: "8px",
    overflow: "hidden",
    height: "100px"
  },

  button: {
    marginTop: "auto",
    textAlign: "center",
    padding: "8px 0",
    borderRadius: "8px",
    background: "#38bdf8",
    color: "#0f172a",
    fontWeight: "600",
    textDecoration: "none",
    transition: "0.2s",
  }
};
