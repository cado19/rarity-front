import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;

const api = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// -------------------- Vehicles Functions --------------------
export const get_active_vehicles = async () => {
  const response = await api.get("/api/dashboard/active_vehicles.php");
  return response;
};
// Fetch number of vehicles reserved
export const get_reserved_vehicles = async () => {
  const response = await api.get("/api/dashboard/reserved_vehicles.php");
  return response;
};
// Fetch vehicles returning
export const get_returning_vehicles = async () => {
  const response = await api.get("/api/dashboard/due_out_count.php");
  return response;
};
// Fetch vehicle number
export const get_vehicle_count = async () => {
  const response = await api.get("/api/dashboard/vehicle_count.php");
  return response;
};
// Fetch all vehicles
export const get_all_vehicles = async () => {
  const response = await api.get(`/api/fleet/all.php`);
  return response;
};
// Fetch vehicles for booking form dropdown
export const get_booking_vehicles = async () => {
  const response = await api.get("/api/fleet/booking_vehicles.php");
  return response.data;
};
// Fetch vehicle extras
export const get_vehicle_extras = async (id) => {
  const response = await api.get(`/api/fleet/read_extras.php`, {
    params: { id },
  });
  return response;
};

// Fetch vehicle basics
export const get_vehicle_base = async (id) => {
  const response = await api.get(`/api/fleet/read_base.php`, {
    params: { id },
  });
  return response;
};

// Fetch vehicle pricing
export const get_vehicle_pricing = async (id) => {
  const response = await api.get(`/api/fleet/read_pricing.php`, {
    params: { id },
  });
  return response;
};

// Fetch vehicle history
export const get_vehicle_history = async (vehicle_id) => {
  const response = await api.post(`/api/fleet/history.php`, { vehicle_id });
  return response;
};

// get a vehicle's requirements
export const get_vehicle_requirements = async (vehicle_id) => {
  const response = await api.get(`/api/fleet/read_requirements.php`, {
    params: { vehicle_id },
  });
  return response;
};

// get a single requirement
export const get_vehicle_requirement = async (id) => {
  const response = await api.get(`/api/fleet/read_requirement.php`, {
    params: { id },
  });
  return response;
};

export const get_all_issues = async () => {
  const response = await api.get(`/api/fleet/read_issues.php`);
  return response;
};

export const get_issue = async (id) => {
  const response = await api.get(`/api/fleet/read_issue.php`, {
    params: { id },
  });
  return response;
};

export const fetchVehicleCategories = async (id) => {
  const response = await api.get(`/api/fleet/all_categories.php`);
  return response;
};

// Get all loans
export const fetchLoans = async () => {
  const response = await api.get("/api/loans/read.php");
  return response.data;
};

// Get single loan by loan_id
export const fetchLoanById = async (id) => {
  const response = await api.get(`/api/loans/read.php?id=${id}`);
  return response.data;
};

// Get single loan by vehicle_id
export const fetchLoanByVehicleId = async (id) => {
  const response = await api.get(`/api/loans/read_by_vehicle.php?id=${id}`);
  return response.data;
};

// Check if loan exists for a vehicle
export const checkLoanExists = async (vehicle_id) => {
  const response = await api.get(`/api/loans/exists.php?vehicle_id=${vehicle_id}`);
  return response.data;
};

// Get repayments for a loan
export const fetchRepaymentsByLoan = async (loan_id) => {
  const response = await api.get(`/api/repayments/by_loan.php?loan_id=${loan_id}`);
  return response.data;
};

// Get repayment by repayment_id
export const fetchRepaymentById = async (repayment_id) => {
  const response = await api.get(`/api/repayments/get.php?repayment_id=${repayment_id}`);
  return response.data;
};

// -------------------- Workorder Functions --------------------

// get all work orders
export const fetchWorkOrders = async () => {
  const response = api.get(`/api/workorders/all.php`);
  return response;
};

// get single work order
export const fetchWorkOrder = async (id) => {
  const response = api.get(`/api/workorders/read.php`, {
    params: { id },
  });
  return response;
};

// get a vehicle's work order
export const fetchVehicleWorkOrder = async (vehicle_id, limit = null) => {
  const response = api.get(`/api/workorders/by_vehicle.php`, {
    params: { vehicle_id, limit },
  });
  return response;
};

// get a vehicles' work order total aggregate
export const getVehicleWorkOrderStats = async (page = 1, limit = 10) => {
  const response = await api.post("/api/workorders/stats.php", { page, limit });
  return response.data;
};


// -------------------- Bookings Functions --------------------
// get all bookings
export const fetchBookings = async () => {
  const response = await api.get("/api/bookings/all.php");
  return response;
};

// get cancelled bookings
export const fetchCancelledBookings = async () => {
  const response = await api.get("/api/bookings/cancelled.php");
  return response;
};

// get completed bookings
export const fetchCompletedBookings = async () => {
  const response = await api.get("/api/bookings/completed.php");
  return response;
};

// get upcoming bookings
export const fetchUpcomingBookings = async () => {
  const response = await api.get("/api/bookings/upcoming.php");
  return response;
};

// get active bookings
export const fetchActiveBookings = async () => {
  const response = await api.get("/api/bookings/active.php");
  return response;
};

// get single booking
export const fetchBooking = async (id) => {
  const response = await api.get(`/api/bookings/read_single.php`, {
    params: { id },
  });
  return response;
};

// get single booking's payments 
export const fetchBookingPayments = async (booking_id) => {
  const response = await api.get(`/api/booking_payments/read.php`, {
    params: { booking_id },
  });
  return response;
};

// get invoice for a booking
export const fetchBookingInvoice = async (booking_id) => {
  const response = await api.post(`/api/invoices/get_by_booking.php`, {
    booking_id,
  });
  return response;
};

// get all invoices
export const fetchInvoices = async () => {
  const response = await api.get(`/api/invoices/get_all.php`);
  return response;
};

// get all paid invoices
export const fetchPaidInvoices = async () => {
  const res = await api.get("/api/invoices/paid.php");
  return res.data.invoices;
};

// get all unpaid invoices
export const fetchUnpaidInvoices = async () => {
  const res = await api.get("/api/invoices/unpaid.php");
  return res.data.invoices;
};

// get all partially paid invoices
export const fetchPartiallyPaidInvoices = async () => {
  const res = await api.get("/api/invoices/partially_paid.php");
  return res.data.invoices;
};

// get all cancelled invoices
export const fetchCancelledInvoices = async () => {
  const res = await api.get("/api/invoices/cancelled.php");
  return res.data.invoices;
};

// get invoice
export const fetchInvoice = async (invoice_id) => {
  const response = api.post(`/api/invoices/get_full.php`, { invoice_id });
  return response;
};

// get reservations
export const fetchReservations = async (id) => {
  const response = await api.get(`/api/reservations/read.php`);
  return response;
};

// get reservation
export const fetchReservation = async (id) => {
  const response = await api.get(`/api/reservations/show.php`);
  return response;
};

// Fetch Booking History
export const fetchBookingHistory = async (
  page = 1,
  limit = 25,
  action = "",
  date = ""
) => {
  let url = `api/bookings/history_all.php?page=${page}&limit=${limit}`;

  if (action) {
    url += `&action=${action}`;
  }

  if (date) {
    url += `&date=${date}`;
  }

  return api.get(url);
};

// Fetch Single Booking History
export const fetchHistory = async (id) => {
  return api.get(
    `api/bookings/history_single.php?id=${id}`
  );
};

// Fetch Booking Payments
export const fetchAllBookingPayments = async () => {
  const res = api.get("api/booking_payments/read_all.php");
  return res;
}

// -------------------- Customers Functions --------------------
// get customers
export const fetchCustomers = async () => {
  const response = await axios.get(baseUrl + "/api/customers/all.php");
  return response;
};

// get recent customers
export const fetchRecentCustomers = async () => {
  const response = await axios.get(baseUrl + "/api/customers/recent.php");
  return response;
};

// get customer
export const fetchCustomer = async (id) => {
  const response = await api.get(`/api/customers/read_single.php?id=${id}`);
  return response;
};

// get customers for creating a booking
export const fetchBookingCustomers = async () => {
  const response = await api.get("/api/customers/booking_customers.php");
  return response.data;
};

// -------------------- Drivers Functions --------------------
// get drivers for creating a booking
export const fetchBookingDrivers = async () => {
  const response = await api.get("/api/drivers/booking_drivers.php");
  return response.data;
};

// -------------------- Agent Functions --------------------
//get all agents
export const fetchAgents = async () => {
  const response = await api.get(`/api/accounts/all.php`);
  return response.data;
};
// get role names and ids
export const fetchAccountRoles = async () => {
  const response = await api.get(`/api/accounts/list_roles.php`);
  return response.data;
};

export const fetchAgentDetails = async (id) => {
  const response = await api.get(`/api/accounts/read_agent.php`, {
    params: { id },
  });
  return response.data;
};

export const fetchAgentCommissionPlans = async (id) => {
  const response = await api.get(`/api/commissions/agent_commissions.php`, {
    params: { agent_id: id },
  });
  return response.data;
};

export const fetchAgentCategoryRates = async (agent_id) => {
  const response = await api.get(`/api/agents/read_category_rates.php`, {
    params: { agent_id },
  });
  return response;
};

export const fetchAgentBookings = async (agent_id) => {
  const response = await api.get(`/api/bookings/agent_bookings.php`, {
    params: { agent_id },
  });
  return response.data;
};




// Fetch all conversations for an agent
export const fetchAgentChats = async (agent_id) => {
  const res = await api.post("/api/chat/list_agent.php", { agent_id });
  return res.data; // { status, conversations }
};

// Fetch number of unread agent messages
export const fetchAgentUnread = async (agent_id) => {
  const res = await api.post("api/chat/unread_agent.php", { agent_id });
  return res.data;
};

// Fetch messages in a conversation
export const fetchMessages = async (conversation_id) => {
  const res = await api.post("api/chat/read.php", {
    conversation_id,
    viewer_role: "agent",
  });
  return res.data;
};

// Dashboard Stats
export const getDashboardStats = async (account_id, month = null, year = null) => {
  const body = {
    account_id,
    ...(month && { month }),
    ...(year && { year }),
  };
  const response = await api.post("/api/dashboard/web_home_stats.php", body);
  return response.data;
};

// actively booked vehicles
export const fetchActiveVehicles = async () => {
  const res = await api.get("api/dashboard/active_vehicles.php");
  return res;
}
