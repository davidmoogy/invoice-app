import FilterDropdown from "./FilterDropdown";

export default function HeaderActions({ open, status, invoiceCount, onToggleFilter, onSelectStatus }) {
  return (
    <header>
      <div className="logo-text">
        <h1>Invoices</h1>
        <p>There are {invoiceCount} invoices</p>
      </div>

      <div className="filter-add-invoice">
        <FilterDropdown 
          open={open} 
          status={status} 
          onSelect={(value) => {
            if (value !== null) {
              onSelectStatus(value);
            } else {
              onToggleFilter();
            }
          }}
        />

        <button className="add">
          <div className="circle">+</div>
          New Invoice
        </button>
      </div>
    </header>
  );
}
