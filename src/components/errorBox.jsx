export default function ErrorBox({ message }) {
  if (!message) return null;
  return (
    <div style={{
      background: "#450a0a",
      padding: "10px",
      marginTop: "10px",
      borderRadius: "8px",
      border: "1px solid #b91c1c",
      color: "#fecaca"
    }}>
      ⚠️ {message}
    </div>
  );
}