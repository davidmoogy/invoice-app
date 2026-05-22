export default function InvoiceCard({ invoice }) {
  return (
    <div className="invoice">
      <div className="invoice-id">{invoice.id}</div>
      <div className="invoice-date">{invoice.date}</div>
      <div className="invoice-client">{invoice.client}</div>
      <div className="invoice-amount">{invoice.amount}</div>
      <div className={`invoice-status ${invoice.status.toLowerCase()}`}>
        <span className="status-dot"></span>
        {invoice.status}
      </div>
      <button className="invoice-arrow">›</button>
    </div>
  );
}
