/** Shared panel for empty and error states. */
export default function State({ title, text, action, onAction, error = false }) {
  return (
    <div className={"state" + (error ? " error" : "")} role={error ? "alert" : undefined}>
      <h2>{title}</h2>
      <p>{text}</p>
      {action && <button className="btn" type="button" onClick={onAction}>{action}</button>}
    </div>
  );
}
