import { useState } from "react";

export default function ThresholdForm({ threshold, onSave }) {
  const [value, setValue] = useState(String(threshold));
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setOk("");
    const n = Number(value);
    if (value.trim() === "" || !Number.isInteger(n) || n < 50 || n > 99) {
      setError("Enter a whole number from 50 to 99.");
      document.getElementById("th").focus();
      return;
    }
    setError("");
    onSave(n);
    setOk("Saved. Alerts now trigger below " + n + "%.");
  };

  return (
    <form onSubmit={submit} noValidate className="card" aria-labelledby="h-th">
      <h2 id="h-th">SLA alert threshold</h2>
      <div className="field">
        <label htmlFor="th">Alert when SLA compliance is below (%)</label>
        <input id="th" inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)}
          aria-invalid={error ? "true" : "false"} aria-describedby="th-e th-h" style={{ width: 110 }} />
        <p className="meta" id="th-h" style={{ margin: "4px 0 0" }}>Whole number, 50 to 99.</p>
        <p className="err" id="th-e">{error}</p>
      </div>
      <button className="btn" type="submit">Save threshold</button>
      <p className="ok" role="status">{ok}</p>
    </form>
  );
}
