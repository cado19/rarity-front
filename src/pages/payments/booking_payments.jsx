import React, { useState, useEffect } from "react";
import { fetchAllBookingPayments } from "../../api/fetch";
import Loading from "../../components/PageContent/Loading";
import BasicTable from "../../components/utility/basicTable";
import PaymentNav from "../../components/navs/paymentnav";
import { bookingPaymentColumns } from "../../components/utility/tableColumns";

export default function BookingPayments() {
  const [payments, setPayments] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getPayments = async () => {
    try {
      const response = await fetchAllBookingPayments();
      setPayments(response.data.payments);
      console.log("Res: ", response);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPayments();
  }, []);

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="bg-white px-4 pb-4 rounded border-gray-200 flex-1 shadow-md">
        <h1 className="text-bold text-center">Error</h1>
        <p className="text-center">{error}</p>
      </div>
    );
  }
  return (
    <div className="bg-white px-4 pb-4 rounded border-gray-200 flex-1 shadow-md mt-2 mx-3">
      <h1 className="text-3xl font-bold text-end text-yellow-600 tracking-wide mb-4 mt-2">
        Booking Payments
      </h1>

      <PaymentNav />
      <BasicTable
        data={payments}
        columns={bookingPaymentColumns}
        columnFilters={columnFilters}
        setColumnFilters={setColumnFilters}
      />
    </div>
  );
}
