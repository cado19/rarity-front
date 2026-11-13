import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;

const api = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// -------------------- Vehicle Functions --------------------

export const save_issue = async (issues) => {
  const issuesUrl = baseUrl + `/api/fleet/create_issue.php`;
  const response = await axios.post(issuesUrl, issues);
  return response;
};

export const save_work_order = async (payload) => {
  const response = api.post(`/api/workorders/create.php`, payload);
  return response;
};


// Save a vehicles's requirement
export const save_requirement = async (payload) => {
  const response = api.post(`/api/fleet/create_requirement.php`, payload);
  return response;
}

// -------------------- Vehicle Loan Functions --------------------
// Create a loan
export const createLoan = async (payload) => {
  const response = await api.post("/api/loans/create.php", payload);
  return response.data;
}

// Create repayment
export const createRepayment = async (payload) => {
  const response = await api.post("/api/repayments/create.php", payload);
  return response.data;
};

// -------------------- Bookings Functions --------------------

// save booking
export const save_booking = async (payload) => {
  const response = await api.post("/api/bookings/create.php", payload);
  return response;
};

// save fuel data
export const save_fuel = async (payload) => {
  const response = await api.post("/api/bookings/fuel.php", payload);
  return response;
};

// complete booking
export const complete_booking_with_mileage = async (payload) => {
  const response = await api.post("api/bookings/complete.php", payload);
  return response;
};

// activate booking
export const activate_booking = async (payload) => {
  const response = await api.post("api/bookings/activate.php", payload);
  return response;
};

// extend booking
export const extend_booking = async (payload) => {
  const response = await api.post("api/bookings/extend.php", payload);
  return response;
}

// assign driver for delivery
export const assign_driver = async (payload) => {
  const response = await api.post(
    "/api/drivers/deliveries/assign_driver.php",
    payload,
  );
  return response;
};

// save payment data
export const save_payment = async (payload) => {
  const response = await api.post("/api/booking_payments/create.php", payload);
  return response;
};

// create an invoice
export const save_invoice = async (payload) => {
  const response = await api.post("/api/invoices/generate.php", payload);
  return response;
}

// create a payment
export const add_payment = async (payload) => {
  const response = await api.post(
    "/api/invoices/add_payment.php",
    payload
  );
  return response;
};

// -------------------- Agent Functions --------------------
// This function posts data to earned commissions as search params
export const get_agent_commissions = async (payload) => {
  const response = await api.post(
    `/api/commissions/earned_commissions.php`,
    payload,
  );
  return response;
};

export const submit_agent_rate = async (id, payload) => {
  const response = await api.post("/api/commissions/update_rate.php", {
    agent_id: id,
    ...payload,
  });
  return response;
};
export const submit_agent_password = async (id, payload) => {
  const response = await api.post(`/api/accounts/update_pass.php`, {
    agent_id: id,
    ...payload,
  });
  return response;
};
export const submit_agent_commission = async (payload) => {
  const response = await api.post(`/api/commissions/update_rate.php`, {
    ...payload,
  });
  return response;
};

// Create a new agent with roles
export const createAgent = async (agentData) => {
  const response = await api.post("/api/accounts/create_agent.php", agentData);
  return response.data;
};

// Initiate a conversation
export const initiateConversation = async (
  agent_id,
  customer_id,
  message = "Hello, how are you",
) => {
  const res = await api.post("/api/chat/initiate.php", {
    agent_id,
    customer_id,
    message,
  });
  return res.data; // { status, conversation_id }
};

// Send a new message
export const sendMessage = async (
  conversation_id,
  sender_id,
  sender_role,
  message,
) => {
  const res = await api.post("/tests/send.php", {
    conversation_id,
    sender_id,
    sender_role,
    message,
  });
  return res.data; // { status, message }
};
