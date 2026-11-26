import { Link } from "react-router-dom";
import { formatDateOnly, formatDateTime } from "./useDateFormatter";
export const historyColumns = [
  {
    accessorKey: "booking_no",
    header: "Booking No",
  },
  {
    accessorKey: "performed_by",
    header: "Performed By",
  },
  {
    accessorKey: "action",
    header: "Action",
  },
  {
    accessorKey: "created_at",
    header: "Date",
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const row = info.row.original;

      return (
        <Link to={`/history/${row.id}`}>
          View
        </Link>
      );
    },
  },
];

export const activeVehicleColumns = [
  {
    accessorKey: "booking_no",
    header: "Booking No",
  },
  {
    accessorKey: "make",
    header: "Make",
  },
  {
    accessorKey: "model",
    header: "Model",
  },
  {
    accessorKey: "number_plate",
    header: "Number Plate",
  },
  {
    accessorKey: "end_date",
    header: "End",
    cell: ({ row }) => formatDateOnly(row.original.end_date)
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const row = info.row.original;

      return (
        <Link to={`/booking/${row.booking_id}`}>
          View
        </Link>
      );
    },
  },
]

export const bookingColumns = [
  {
    accessorKey: "booking_no",
    header: "No",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "client",
    header: "Client",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "vehicle",
    header: "Vehicle",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "number_plate",
    header: "Number Plate",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "start_date",
    header: "Start Date",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "end_date",
    header: "End Date",
    cell: (info) => info.getValue(),
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const booking = info.row.original;
      return <Link to={`/booking/${booking.id}`}>Details</Link>;
    },
  },
];

export const bookingPaymentColumns = [
  {
    accessorKey: "booking_id",
    header: "Booking",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "payment_no",
    header: "Payment No",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "ref",
    header: "Ref",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "created_at",
    header: "Time",

    filterFn: (row, columnId, filterValue) => {
      const formattedDate = formatDateTime(row.original.created_at).toLowerCase();
      return formattedDate.includes(filterValue.toLowerCase());
    },
    cell: ({row}) => formatDateTime(row.original.created_at),
  },
];

export const reservationColumns = [
  {
    accessorKey: "client",
    header: "Client",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: (info) => info.getValue(),
  },

  {
    accessorKey: "start_date",
    header: "Start Date",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "end_date",
    header: "End Date",
    cell: (info) => info.getValue(),
  },
  // {
  //   id: "details",
  //   header: "Details",
  //   cell: (info) => {
  //     const booking = info.row.original;
  //     return <Link to={`/booking/${booking.id}`}>Details</Link>;
  //   },
  // }
];

export const clientColumns = [
  {
    accessorKey: "first_name",
    header: "First Name",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "last_name",
    header: "Last Name",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "id_no",
    header: "ID",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "phone_no",
    header: "Tel",
    cell: (info) => info.getValue(),
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const customer = info.row.original;
      return <Link to={`/customer/${customer.id}`}>Details</Link>;
    },
  },
];

export const issueColumns = [
  {
    accessorKey: "vehicle",
    header: "Vehicle",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "cost",
    header: "Cost",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: (info) => {
      const timestamp = info.getValue();
      const date = new Date(timestamp);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const issue = info.row.original;
      return <Link to={`/issues/${issue.id}`}>Details</Link>;
    },
  },
];

export const earningsColumns = [
  {
    accessorKey: "booking_no",
    header: "No",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "commission",
    header: "Commission",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "start_date",
    header: "From",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "end_date",
    header: "To",
    cell: (info) => info.getValue(),
  },
];

export const agentColumns = [
  {
    accessorKey: "name",
    header: "Name",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "phone_no",
    header: "Phone number",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "country",
    header: "Country",
    cell: (info) => info.getValue(),
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const agent = info.row.original;
      return <Link to={`/agent/${agent.id}`}>Details</Link>;
    },
  },
];

export const invoiceColumns = [
  {
    accessorKey: "invoice_number",
    header: "#",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "subject",
    header: "Subject",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "due_date",
    header: "Due",
    cell: (info) => formatDateOnly(info.getValue()),
  },
  {
    id: "vehicle",
    header: "Vehicle",
    cell: (info) => {
      const invoice = info.row.original;
      return `${invoice.make} ${invoice.model} (${invoice.number_plate})`;
    },
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const invoice = info.row.original;
      return <Link to={`/invoices/${invoice.invoice_id}`}>Details</Link>;
    },
  },
];
export const requirementColumns = [
  {
    accessorKey: "title",
    header: "Title",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: (info) => info.getValue(),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (info) => info.getValue(),
  },
  {
    id: "category",
    header: "Category",
    cell: (info) => info.getValue(),
  },
  {
    id: "due_date",
    header: "Due",
    cell: (info) => formatDateOnly(info.getValue()),
  },
  {
    id: "details",
    header: "Details",
    cell: (info) => {
      const requirement = info.row.original;
      return (
        <Link
          to={`/vehicle/${requirement.vehicle_id}/requirements/${requirement.id}`}
        >
          Details
        </Link>
      );
    },
  },
];
