import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getItemById } from "../services/api";
import Loading from "../components/Loading";
import ErrorBox from "../components/ErrorBox";

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getItemById(id)
      .then(setItem)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Item #{id}</h1>

      <ErrorBox message={error} />

      {loading ? <Loading /> : (
        <pre style={styles.pre}>
          {JSON.stringify(item, null, 2)}
        </pre>
      )}
    </div>
  );
}

const styles = {
  pre: {
    background: "#0f172a",
    color: "#e2e8f0",
    padding: "15px",
    borderRadius: "8px",
    overflow: "auto"
  }
};
