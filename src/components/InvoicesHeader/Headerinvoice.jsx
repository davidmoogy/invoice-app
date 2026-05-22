import { useState } from "react";
import "./HeaderInvoice.css";
import HeaderActions from "./HeaderActions";
import InvoicesList from "./InvoicesList";

const invoices = [
  {
    id: "#RT3080",
    date: "Due 19 Aug 2021",
    client: "Jensen Huang",
    amount: "£ 1,800.90",
    status: "Paid",
  },
  {
    id: "#XM9141",
    date: "Due 21 Aug 2021",
    client: "Alex Johnson",
    amount: "£ 620.00",
    status: "Pending",
  },
  {
    id: "#FV2353",
    date: "Due 24 Aug 2021",
    client: "Sarah Connor",
    amount: "£ 3,240.50",
    status: "Paid",
  },
  {
    id: "#AA1209",
    date: "Due 30 Aug 2021",
    client: "Michael Scott",
    amount: "£ 450.00",
    status: "Pending",
  },
  {
    id: "#TY4821",
    date: "Due 02 Sep 2021",
    client: "Emma Watson",
    amount: "£ 1,120.75",
    status: "Paid",
  },
];

export default function Headerinvoice() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("All");

  const handleSelect = (value) => {
    setStatus(value);
    setOpen(false);
  };

  const filteredInvoices =
    status === "All"
      ? invoices
      : invoices.filter(
          (invoice) =>
            invoice.status.toLowerCase() === status.toLowerCase()
        );

  return (
    <>
      <HeaderActions
        open={open}
        status={status}
        invoiceCount={filteredInvoices.length}
        onToggleFilter={() => setOpen(!open)}
        onSelectStatus={handleSelect}
      />
      <InvoicesList invoices={filteredInvoices} />
    </>
  );
}