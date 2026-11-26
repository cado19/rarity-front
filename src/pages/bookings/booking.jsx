import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams, Link } from "react-router-dom";
import Swal from "sweetalert2";
import { FaArrowLeft, FaComments, FaDownload } from "react-icons/fa";
import { Mosaic, BlinkBlur } from "react-loading-indicators";
import { baseURL, contractSignUrl, contractViewUrl } from "../../constants/url";
import { voucherUrl } from "../../constants/url";
import { feUrl } from "../../constants/url";
import BookingInfoBoxes from "../../components/infoboxes/BookingInfoBoxes";
import axios from "axios";
import Extend from "./extend";
import Delivery from "./delivery";
import Loading from "../../components/PageContent/Loading";
import Fuel from "./fuel";
import AddMedia from "./add_media";
import {
  fetchBooking,
  fetchBookingInvoice,
  fetchBookingPayments,
} from "../../api/fetch";
import {
  activate_booking,
  assign_driver,
  complete_booking_with_mileage,
  extend_booking,
  save_fuel,
  save_payment,
} from "../../api/post";
import { useChat } from "../../context/ChatContext";
import {
  cancel_booking,
  update_booking_payment,
  revertBookingStatus,
} from "../../api/put";
import InvoiceForm from "../../components/forms/InvoiceForm";
import AddPaymentForm from "../../components/forms/AddPaymentForm";
import PaymentModal from "./pay";

export default function Booking() {
  const { id } = useParams();
  const { openChatWithCustomer } = useChat();
  const [roleId, setRoleId] = useState(null);
  const [booking, setBooking] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false); // state for loading when media is being uploaded
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // this is used to control the extend date modal
  const [fuelModalOpen, setFuelModalOpen] = useState(false); // this is used to control the fuel modal
  const [mediaModalOpen, setMediaModalOpen] = useState(false); // this is used to control the fuel modal
  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false); // this is used to control the delivery modal
  const [voucherBtnOpen, setVoucherBtnOpen] = useState(false); // this is used to control the voucher links dropdown
  const [contractBtnOpen, setContractBtnOpen] = useState(false); // this is used to control the contract options dropdown
  const [invoiceBtnOpen, setInvoiceBtnOpen] = useState(false); // this is used to control the invoice options dropdown
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false); // this is used to control the invoice modal
  const [paymentModalOpen, setPaymentModalOpen] = useState(false); // this is used to control the modal for adding a payment
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [editPaymentModalOpen, setEditPaymentModalOpen] = useState(false); // this is used to control the modal for editing a payment
  const [total, setTotal] = useState(0); // this is used because total changes with driver fee
  const [showPayments, setShowPayments] = useState(false);

  const [extendInfo, setExtendInfo] = useState(null);
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const videoDisplayUrl = import.meta.env.VITE_VIDEO_URL;
  const extendUrl = baseUrl + `/api/bookings/extend.php`;
  // const fuelUrl = baseUrl + `/api/bookings/update_fuel.php`;
  const SignUrl = contractSignUrl + `${id}`; // url
  //  for signing contract
  const contractURL = contractViewUrl + `${id}`;
  // const bookingVoucherURL = voucherUrl + `${id}`;
  // const bookingVoucherURL = import.meta.env.VITE_OUR_URL + `/booking/voucher/${id}`;

  const bookingVoucherUrl = import.meta.env.VITE_VOUCHER_URL + `${id}`;
  const bookingVoucherUsdUrl = import.meta.env.VITE_VOUCHER_USD_URL + `${id}`;
  const videoUploadUrl = baseUrl + `/api/bookings/upload.php`;
  const navigate = useNavigate();
  const location = useLocation();

  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData.id;

  const checkMessage = () => {
    if (location.state) {
      if (location.state.message == "Booking cancelled") {
        Swal.fire({
          title: "Booking Cancelled",
          text: "The booking has been cancelled",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Booking could not be cancelled") {
        Swal.fire({
          // title: "Booking could not be cancelled",
          text: "The booking could not be cancelled",
          icon: "error",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Booking completed") {
        Swal.fire({
          title: "Booking completed",
          text: "The booking has been completed",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Booking could not be completed") {
        Swal.fire({
          title: "Booking could not be completed",
          // text: "The booking could not been completed",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Booking created successfully") {
        Swal.fire({
          title: "Booking created",
          text: "The booking has been created successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Booking activated") {
        Swal.fire({
          title: "Booking activated",
          text: "The booking has been activated successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Booking could not be activated") {
        Swal.fire({
          title: "Booking activated",
          text: "Booking could not be activated",
          icon: "error",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Booking updated successfully") {
        Swal.fire({
          title: "Booking updated",
          text: "Booking has been updated successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (location.state.message == "Contract successfully signed") {
        Swal.fire({
          title: "Contract signed",
          text: "Contract successfully signed",
          icon: "success",
          confirmButtonText: "OK",
        });
      }
    }
  };

  const getRoleId = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setRoleId(user.role_id);
    }
  };

  // function to handle extend date of booking
  const extendData = async (data) => {
    // const data = {id: id, endDate: endDate};
    console.log(data);
    setIsModalOpen(false);
    try {
      const response = await extend_booking(data);
      // condition to check if the response is successful
      Swal.fire({
        title: "Booking extended",
        text: "The booking has been extended successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
      getBooking();
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "The booking couldn't be extended",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  // upload image function
  const handleUpload = async (data) => {
    if (!data) return;
    setUploading(true);
    setMediaModalOpen(false);
    const formData = new FormData();
    formData.append("video", data);
    formData.append("booking_id", id);

    // push to server
    try {
      const response = await axios.post(videoUploadUrl, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      // console.log("Upload success: ", response.data);
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      // setShow(false);
      setUploading(false);
    }
  };

  // function to handle saving of fuel data
  const fuelVehicle = async (data) => {
    setFuelModalOpen(false);
    try {
      await save_fuel(data);
      Swal.fire({
        title: "Fuel added",
        text: "The fuel has been added successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
      getBooking();
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "The fuel couldn't be added",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const recordPayment = async (data) => {
    setPaymentModalOpen(false);
    // console.log("Payment payload: ", data);
    try {
      await save_payment(data); // API call
      Swal.fire({
        title: "Payment Recorded",
        text: "The payment has been added successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
      getPayments(); // refresh booking details
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "The payment couldn't be added",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const updatePayment = async (data) => {
    setEditPaymentModalOpen(false);
    try {
      await update_booking_payment(data);
      Swal.fire({
        title: "Payment Recorded",
        text: "The payment has been updated successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
      getPayments();
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "The payment couldn't be updated",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const assignDriver = async (data) => {
    setDeliveryModalOpen(false);
    // console.log("Delivery payload: ", data);
    try {
      await assign_driver(data);
      Swal.fire({
        title: "Driver assigned",
        text: "The driver has been assigned successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
      getBooking();
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "The driver couldn't be assigned",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  // function to cancel booking
  const cancelBooking = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Cancelling booking",
      confirmButtonText: "Yes",
      denyButtonText: "No",
      showDenyButton: true,
      showConfirmButton: true,
    });

    if (result.isConfirmed) {
      try {
        const response = await cancel_booking(id, booking.account_id);
        console.log("Cancel response: ", response);
        if (response.data.status === "Success") {
          Swal.fire({
            title: "Success",
            text: "The booking has been cancelled",
            icon: "success",
            confirmButtonText: "OK",
          });
          // Refresh booking data so UI shows updated status
          getBooking();
        } else {
          Swal.fire({
            title: "Error",
            text: response.data.message,
            icon: "error",
            confirmButtonText: "OK",
          });
        }
      } catch (err) {
        Swal.fire({
          title: "Error",
          text: "Request failed",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    }
  };

  // function to complete booking
  const completeBooking = () => {
    Swal.fire({
      title: "Complete Booking",
      text: "Enter vehicle mileage",
      input: "number",
      inputAttributes: {
        min: 0,
        step: 1,
      },
      showCancelButton: true,
      confirmButtonText: "Complete",
      inputValidator: (value) => {
        // if (!value) {
        //   return "Mileage is required";
        // }
        if (value < 0) {
          return "Mileage cannot be negative";
        }
        return null; // valid
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        const mileage = result.value;

        try {
          const response = await complete_booking_with_mileage({
            id,
            vehicle_id: booking.vehicle_id,
            user_id: userId,
            // mileage,
          });

          if (response.data.status === "Success") {
            Swal.fire({
              title: "Booking completed",
              text: "Mileage logged successfully",
              icon: "success",
              confirmButtonText: "OK",
            });
            // Refresh booking data so UI shows updated status/mileage
            getBooking();
          } else {
            Swal.fire("Error", response.data.message, "error");
          }
        } catch (err) {
          Swal.fire("Error", "Request failed", "error");
        }
      }
    });
  };

  // function to activate booking
  const activateBooking = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Activating booking",
      confirmButtonText: "Yes",
      denyButtonText: "No",
      showDenyButton: true,
      showConfirmButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        // navigate(`/booking/${id}/activate`);
        try {
          const response = await activate_booking({
            id,
            user_id: userId,
          });
          console.log(response);
          if (response.data.status === "Success") {
            Swal.fire({
              title: "Booking activated",
              icon: "success",
              confirmButtonText: "OK",
            });
            // Refresh booking data so UI shows updated status
            getBooking();
          } else {
            Swal.fire("Error", response.data.message, "error");
          }
        } catch (error) {
          Swal.fire("Error", "Request failed", "error");
        }
      }
    });
  };

  const handleRevertStatus = async () => {
    try {
      const decision = await Swal.fire({
        title: "Revert Booking Status?",
        text: "This will restore the booking's previous status.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Revert",
      });

      if (!decision.isConfirmed) return;



      const result = await revertBookingStatus(id, booking.account_id);
      // console.log("Revert result: ", result);

      if (result.status === "Success") {
        Swal.fire({
          title: "Success",
          text: `${result.old} → ${result.new}`,
          icon: "success",
        });

        getBooking();
      } else {
        Swal.fire({
          title: "Error",
          text: result.message,
          icon: "error",
        });
      }
    } catch (error) {
      console.error(error);

      Swal.fire({
        title: "Error",
        text: "Unable to revert booking",
        icon: "error",
      });
    }
  };

  // copy video url
  const copyVideoLink = () => {
    navigator.clipboard.writeText(videoDisplayUrl + "/" + booking.url);
    Swal.fire({
      title: "Link copied",
      text: "Video link has been copied to your clipboard",
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  // copy signature url
  const copySignatureLink = () => {
    navigator.clipboard.writeText(SignUrl);
    Swal.fire({
      title: "Link copied",
      text: "Signature link has been copied to your clipboard",
      icon: "success",
      confirmButtonText: "OK",
    });
  };
  // copy kes voucher url
  const copyVoucherLink = () => {
    navigator.clipboard.writeText(bookingVoucherUrl);
    Swal.fire({
      title: "Link copied",
      text: "Voucher link has been copied to your clipboard",
      icon: "success",
      confirmButtonText: "OK",
    });
  };
  // copy usd voucher url
  const copyVoucherLinkUsd = () => {
    navigator.clipboard.writeText(bookingVoucherUsdUrl);
    Swal.fire({
      title: "Link copied",
      text: "Voucher link has been copied to your clipboard",
      icon: "success",
      confirmButtonText: "OK",
    });
  };
  // copy contract url
  const copyContractLink = () => {
    navigator.clipboard.writeText(contractURL);
    Swal.fire({
      title: "Link copied",
      text: "Contract link has been copied to your clipboard",
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  // function to get booking data
  const getBooking = async () => {
    try {
      const response = await fetchBooking(id);
      console.log("Booking: ", response);
      if (response.data.booking.driver_fee > 0) {
        const total =
          Number(response.data.booking.total) +
          Number(response.data.booking.driver_fee);
        setTotal(total);
      }
      setBooking(response.data.booking);
    } catch (error) {
      const errorMessage = "Error: " + error.message;
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getInvoice = async () => {
    try {
      const response = await fetchBookingInvoice(id);
      // console.log(response);
      if (response.data.status === "Success") {
        setInvoice(response.data.invoice);
      }
    } catch (error) {
      const errorMessage = "Error: " + error.message;
      setError(errorMessage);
    }
  };

  const getPayments = async () => {
    try {
      const response = await fetchBookingPayments(id);
      console.log("Booking payments: ", response);
      if (response.data.status === "Success") {
        setPayments(response.data.payments);
      }
    } catch (error) {
      const errorMessage = "Error: " + error.message;
      setError(errorMessage);
    }
  };

  useEffect(() => {
    const fetchEverything = () => {
      getRoleId();
      getInvoice();
      getBooking();
      getPayments();
    };
    fetchEverything();
    // checkMessage();
  }, []);

  // handle back button redirection based on booking state
  const handleBack = () => {
    if (booking.status == "complete") {
      navigate("/bookings/completed");
    } else if (booking.status == "active") {
      navigate("/bookings/active");
    } else if (booking.status == "upcoming") {
      navigate("/bookings/upcoming");
    } else if (booking.status == "cancelled") {
      navigate("/bookings/cancelled");
    } else {
      navigate("/bookings/all");
    }
  };

  if (uploading) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md w-full flex items-center justify-center h-full">
        <BlinkBlur
          color="#32cd32"
          size="large"
          text="Uploading..."
          textColor=""
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md w-full flex items-center justify-center h-full">
        <Mosaic color="#32cd32" size="large" text="Loading..." textColor="" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white px-4 pb-4 rounded border-gray-200 flex-1 shadow-md">
        <h1 className="text-bold text-center">Error</h1>
        <p className="text-center">{error}</p>
      </div>
    );
  }

  // Show balance from payments
  const totalPayments = payments
    ? payments.reduce((sum, p) => sum + Number(p.amount), 0)
    : 0;

  const remainingBalance = Number(booking.total) - totalPayments;

  return (
    <div>
      <InvoiceForm
        bookingId={id}
        show={invoiceModalOpen}
        onClose={() => setInvoiceModalOpen(false)}
        onCreated={(newInvoice) => {
          console.log("Invoice created:", newInvoice);
          getInvoice();
        }}
      />

      {/* <AddPaymentForm
        invoiceId={invoice.invoice_id}
        show={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        onRecorded={(updatedInvoice) => setInvoice(updatedInvoice)}
      /> */}

      <Extend
        show={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        id={id}
        userId={booking?.account_id}
        onSubmit={extendData}
        animate={{
          mount: { scale: 1, y: 0 },
          unmount: { scale: 0.9, y: -100 },
        }}
      />

      <Fuel
        show={fuelModalOpen}
        onClose={() => setFuelModalOpen(false)}
        id={id}
        onSubmit={fuelVehicle}
        animate={{
          mount: { scale: 1, y: 0 },
          unmount: { scale: 0.9, y: -100 },
        }}
      />

      {/* Modal for adding a payment  */}
      <PaymentModal
        show={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        title="Record Payment"
        submitLabel="Record Payment"
        initialValues={{
          booking_id: id,
          amount: "",
          ref: "",
        }}
        onSubmit={recordPayment}
      />

      {/* Modal for editing a payment  */}
      <PaymentModal
        show={editPaymentModalOpen}
        onClose={() => setEditPaymentModalOpen(false)}
        title="Edit Payment"
        submitLabel="Update Payment"
        initialValues={{
          id: selectedPayment?.id,
          booking_id: selectedPayment?.booking_id,
          amount: selectedPayment?.amount,
          ref: selectedPayment?.ref,
        }}
        onSubmit={updatePayment}
      />

      <AddMedia
        show={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSubmit={handleUpload}
        animate={{
          mount: { scale: 1, y: 0 },
          unmount: { scale: 0.9, y: -100 },
        }}
      />

      <Delivery
        show={deliveryModalOpen}
        onClose={() => setDeliveryModalOpen(false)}
        id={id}
        onSubmit={assignDriver}
      />

      <h2 className="text-2xl">Booking: {booking.booking_no}</h2>
      <BookingInfoBoxes
        fname={booking.customer_first_name}
        lname={booking.customer_last_name}
        start={booking.start_date}
        end={booking.end_date}
        duration={booking.duration}
      />
      <div className="flex flex-row gap-4 mt-2 ml-2 mr-1">
        {/* Booking details  */}
        <div className="w-[50rem]  bg-white p-4 rounded border border-gray flex flex-col ">
          {/* Back Button  */}
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-gray-100 transition"
          >
            <FaArrowLeft className="text-[#9ACD32]" /> {/* YellowGreen tone */}
            <span className="text-[#9ACD32] font-medium">Go Back</span>
          </button>
          <p className="leading-loose text-center">
            <span className="font-bold">Agent:</span> {booking.agent}{" "}
          </p>
          <p className="leading-loose text-center">
            <span className="font-bold">Vehicle:</span> {booking.make}{" "}
            {booking.model} {booking.number_plate}
          </p>
          {booking.courtesy === 1 && (
            <>
              <p className="leading-loose text-center">
                <span className="font-bold">COURTESY BOOKING</span>
              </p>

              <p className="leading-loose text-center">
                <span className="font-bold">Claim No:</span> {booking.claim_no}
              </p>
            </>
          )}

          <p className="leading-loose text-center">
            <span className="font-bold">Rate:</span>{" "}
            {booking.custom_rate > 0 ? (
              <span>
                <span className="line-through text-gray-400">
                  {Number(booking.daily_rate).toLocaleString()}
                </span>{" "}
                <span>{Number(booking.custom_rate).toLocaleString()}</span>
              </span>
            ) : (
              <span>{Number(booking.daily_rate).toLocaleString()}</span>
            )}
            /-
          </p>
          {booking.fuel_fee > 0 && (
            <p className="leading-loose text-center">
              <span className="font-bold">Fuel fee:</span> {booking.fuel}
            </p>
          )}

          {/* Total in the event that there is no driver fee  */}
          {booking.driver_fee > 0 && (
            <>
              <p className="leading-loose text-center">
                <span className="font-bold">Days In Nairobi:</span>{" "}
                {booking.in_capital}
              </p>
              <p className="leading-loose text-center">
                <span className="font-bold">Days Outside Nairobi:</span>{" "}
                {booking.out_capital}
              </p>
              <p className="leading-loose text-center">
                <span className="font-bold">Driver Fees:</span>{" "}
                {Number(booking.driver_fee).toLocaleString()}/-
              </p>
              <p className="leading-loose text-center">
                <span className="font-bold">Vehicle Fees:</span>{" "}
                {Number(booking.total).toLocaleString()}
                /-
              </p>
              <p className="leading-loose text-center">
                <span className="font-bold">Subtotal:</span>{" "}
                {Number(total).toLocaleString()}/-
              </p>
            </>
          )}
          {/* Total in the event that there is no driver fee  */}
          {booking.driver_fee == 0 && (
            <p className="leading-loose text-center">
              <span className="font-bold">Total:</span>{" "}
              {Number(booking.total).toLocaleString()}/-
            </p>
          )}

          {Number(booking.cdw_total) > 0 && (
            <p className="leading-loose text-center">
              <span className="font-bold">CDW fee:</span>{" "}
              {Number(booking.cdw_total).toLocaleString()}/-
            </p>
          )}

          {/* Payments  */}
          {payments && payments.length > 0 && (
            <div className="mt-6">
              <button
                onClick={() => setShowPayments(!showPayments)}
                className="text-indigo-600 underline cursor-pointer"
              >
                {showPayments ? "Hide Payments" : "Show Payments"}
              </button>

              {showPayments && (
                <div className="mt-4 border rounded p-4 bg-gray-50">
                  <h3 className="font-semibold mb-2">Payments</h3>
                  <table className="w-full">
                    <thead>
                      <tr>
                        <th>Payment No</th>
                        <th>Reference</th>
                        <th>Amount</th>
                        <th></th>
                      </tr>
                    </thead>

                    <tbody>
                      {payments.map((payment) => (
                        <tr key={payment.id}>
                          <td>{payment.payment_no}</td>
                          <td>{payment.ref}</td>
                          <td>{Number(payment.amount).toLocaleString()}</td>

                          <td>
                            <button
                              onClick={() => {
                                setSelectedPayment(payment);
                                setEditPaymentModalOpen(true);
                              }}
                              className="border border-blue-500 text-blue-500 px-2 py-1 rounded"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <p className="leading-loose text-center mt-4">
                    <span className="font-bold">Remaining Balance:</span>{" "}
                    {remainingBalance.toLocaleString()}/-
                  </p>
                </div>
              )}
            </div>
          )}

          <p className="leading-loose text-center">
            <span className="font-bold">Status:</span> {booking.status}
          </p>
          <p className="leading-loose text-center">
            <span className="font-bold">Driver:</span> {booking.driver_name}
          </p>
          <p className="leading-loose text-center">
            <span className="font-bold">Start Time:</span> {booking.start_time}
          </p>
          <p className="leading-loose text-center">
            <span className="font-bold">End Time:</span> {booking.end_time}
          </p>
          <p className="leading-loose text-center">
            <span className="font-bold">Distance driven:</span>{" "}
            {Number(booking.mileage).toLocaleString()}km
          </p>
          <hr />
          <div className="flex flex-row gap-4 w-full mt-10">
            {/* Revert status button for all booking status except upcoming  */}
            {booking.status !== "upcoming" && (
              <button
                onClick={handleRevertStatus}
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded shadow-md transition duration-300"
              >
                Revert Status
              </button>
            )}
            {/* Activate booking button for upcoming booking status */}
            {booking.status == "upcoming" && (
              <button
                className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-bold py-2 px-4 rounded transition duration-300"
                onClick={() => activateBooking()}
              >
                Activate Booking
              </button>
            )}
            {/* Extend booking button for active booking status */}
            {booking.status == "active" && (
              <button
                className="border border-gray-800 text-gray-800 dark:border-gray-400 dark:text-gray-400 hover:bg-gray-800 hover:text-white dark:hover:bg-gray-400 dark:hover:text-gray-800 font-bold py-2 px-4 rounded transition duration-300"
                onClick={() => setIsModalOpen(true)}
              >
                Extend Booking
              </button>
            )}
            {/* Edit booking button */}
            <button
              className="border border-green-700 text-green-700 hover:bg-green-700 hover:text-white font-bold py-2 px-4 rounded transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 dark:border-green-400 dark:text-green-400 dark:hover:bg-green-400 dark:hover:text-black"
              onClick={() => navigate(`/bookings/edit/${id}`)}
            >
              Edit Booking
            </button>
            {/* Cancel booking button for all booking status except cancelled  */}
            {booking.status != "cancelled" && (
              <button
                className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-2 px-4 rounded transition duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-400 dark:hover:text-black"
                onClick={() => cancelBooking()}
              >
                Cancel Booking
              </button>
            )}
            {/* Extend booking button for active booking status */}
            {booking.status == "active" && (
              <button
                className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-bold py-2 px-4 rounded transition duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-400 dark:hover:text-black"
                onClick={() => completeBooking()}
              >
                Complete Booking
              </button>
            )}
            <button
              className="border  border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white font-bold py-2 px-4 rounded transition duration-300"
              onClick={() => setFuelModalOpen(true)}
            >
              Fuel Vehicle
            </button>
            <button
              className="border border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white font-bold py-2 px-4 rounded transition duration-300 mt-4"
              onClick={() => setPaymentModalOpen(true)}
            >
              Record Payment
            </button>
            {booking.url ? (
              <>
                <button
                  className="border  border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white font-bold py-2 px-4 rounded transition duration-300"
                  onClick={() => copyVideoLink()}
                >
                  Copy Vehicle Video Link
                </button>
                )
              </>
            ) : (
              <>
                <button
                  className="border  border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white font-bold py-2 px-4 rounded transition duration-300"
                  onClick={() => setMediaModalOpen(true)}
                >
                  Upload Vehicle Video
                </button>
              </>
            )}
          </div>
          <div className="row">
            <p
              className="text-blue-600 underline cursor-pointer mt-4 mb-4 px-2 py-2"
              onClick={() => setDeliveryModalOpen(true)}
            >
              Would you like to assign a driver for delivery?
            </p>
          </div>
        </div>

        {/* Contract details  */}
        <div className="h-[25rem] bg-white p-4 rounded-sm border border-gray-200 flex flex-col flex-1">
          <h1 className="2xl">Contract Details</h1>
          <p>
            This is a contract of a booking between the renter{" "}
            <span className="font-bold">Rarity rental</span> and client{" "}
            <span className="font-bold">
              {booking.customer_first_name} {booking.customer_last_name}
            </span>
          </p>
          <p className="mt-2">
            Contract status is{" "}
            <span className="font-bold">{booking.signature_status}</span>
          </p>
          {/* voucher button  */}
          <div className="relative inline-block text-left">
            <button
              className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-bold mt-2 py-2 px-4 rounded transition duration-300"
              onClick={() => setVoucherBtnOpen(!voucherBtnOpen)}
            >
              Voucher Options
            </button>

            {voucherBtnOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border rounded shadow-lg z-10 flex flex-col">
                <button
                  className="px-4 py-2 hover:bg-blue-100 text-blue-700 text-left"
                  onClick={() => {
                    setVoucherBtnOpen(false);
                    copyVoucherLink();
                  }}
                >
                  Copy Voucher Link (KES)
                </button>
                <button
                  className="px-4 py-2 hover:bg-blue-100 text-blue-700 text-left"
                  onClick={() => {
                    setVoucherBtnOpen(false);
                    copyVoucherLinkUsd();
                  }}
                >
                  Copy Voucher Link (USD)
                </button>
                <a
                  href={`https://backend.raritycars.com/api/bookings/download.php?id=${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 hover:bg-green-100 text-green-700 text-left"
                  onClick={() => setVoucherBtnOpen(false)}
                >
                  Download Voucher (KES)
                </a>
                <a
                  href={`https://backend.raritycars.com/api/bookings/download_usd.php?id=${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 hover:bg-yellow-100 text-yellow-700 text-left"
                  onClick={() => setVoucherBtnOpen(false)}
                >
                  Download Voucher (USD)
                </a>
              </div>
            )}
          </div>

          {/* contract button  */}
          <div className="relative inline-block text-left">
            <button
              className="border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white font-bold mt-2 py-2 px-4 rounded transition duration-300"
              onClick={() => setContractBtnOpen(!contractBtnOpen)}
            >
              Contract Options
            </button>

            {contractBtnOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border rounded shadow-lg z-10 flex flex-col">
                <button
                  className="px-4 py-2 hover:bg-gray-100 text-gray-800 text-left"
                  onClick={() => {
                    setContractBtnOpen(false);
                    copySignatureLink();
                  }}
                >
                  Copy Signature Link
                </button>
                <button
                  className="px-4 py-2 hover:bg-gray-100 text-gray-800 text-left"
                  onClick={() => {
                    setContractBtnOpen(false);
                    copyContractLink();
                  }}
                >
                  Copy Contract Link
                </button>
                <a
                  href={`https://backend.raritycars.com/api/contracts/download.php?id=${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 hover:bg-green-100 text-green-700 text-left"
                  onClick={() => setContractBtnOpen(false)}
                >
                  Download Contract PDF
                </a>
              </div>
            )}
          </div>

          {/* {booking.ct_status == "unsigned" && (
            <button
              className="border border-green-700 text-green-700 hover:bg-green-700 hover:text-white font-bold mt-2 py-2 px-4 rounded transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 dark:border-green-400 dark:text-green-400 dark:hover:bg-green-400 dark:hover:text-black"
              onClick={() => copySignatureLink()}
            >
              Sign contract link
            </button>
          )}
          <button
            className="border border-green-700 text-green-700 hover:bg-green-700 hover:text-white font-bold mt-2 py-2 px-4 rounded transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 dark:border-green-400 dark:text-green-400 dark:hover:bg-green-400 dark:hover:text-black"
            onClick={() =>
              navigate(`/sign_contract/${id}/${booking.vehicle_id}`)
            }
          >
            Sign contract
          </button> */}

          {/* Invoice button */}
          <div className="relative inline-block text-left">
            <button
              className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white font-bold mt-2 py-2 px-4 rounded transition duration-300"
              onClick={() => setInvoiceBtnOpen(!invoiceBtnOpen)}
            >
              Invoice Options
            </button>

            {invoiceBtnOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-10 flex flex-col">
                {/* View or Generate Invoice */}
                {invoice ? (
                  <Link
                    to={`/invoices/${invoice.id}`}
                    className="px-4 py-2 hover:bg-purple-100 text-purple-700"
                    onClick={() => setInvoiceBtnOpen(false)}
                  >
                    View Invoice
                  </Link>
                ) : (
                  <button
                    className="px-4 py-2 hover:bg-purple-100 text-purple-700 text-left"
                    onClick={() => {
                      setInvoiceBtnOpen(false);
                      setInvoiceModalOpen(true);
                    }}
                  >
                    Generate Invoice
                  </button>
                )}

                {/* Record Payment */}
                <button
                  className="px-4 py-2 hover:bg-green-100 text-green-700 text-left"
                  onClick={() => {
                    setInvoiceBtnOpen(false);
                    setPaymentModalOpen(true);
                  }}
                >
                  Record Payment
                </button>
              </div>
            )}
          </div>

          {/* Chat section */}
          <button
            onClick={() => openChatWithCustomer(booking.customer_id)}
            className="bg-blue-600 text-white mt-2 p-2 rounded-full hover:bg-blue-700 transition flex items-center justify-center"
            title="Chat"
          >
            <FaComments className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}
