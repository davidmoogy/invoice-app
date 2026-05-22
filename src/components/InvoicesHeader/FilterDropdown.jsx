export default function FilterDropdown({ open, status, onSelect }) {
  return (
    <div className="filter-wrapper">
      <button className="filter" onClick={() => onSelect(null)}>
        Filter by status: {status} ↓
      </button>
      {open && (
        <div className="dropdown">
          <button onClick={() => onSelect("All")}>All</button>
          <button onClick={() => onSelect("Paid")}>Paid</button>
          <button onClick={() => onSelect("Pending")}>Pending</button>
          <button onClick={() => onSelect("Draft")}>Draft</button>
        </div>
      )}
    </div>
  );
}
