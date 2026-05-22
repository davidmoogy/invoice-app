import InvoiceCard from "./InvoiceCard";
import EmptyState from "./EmptyState";

export default function InvoicesList({ invoices }) {
  return (
    <div className="invoices-container">
      {invoices.length > 0 ? (
        invoices.map((invoice) => (
          <InvoiceCard key={invoice.id} invoice={invoice} />
        ))
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
