import React, { useEffect, useState } from "react";
import { Mosaic } from "react-loading-indicators";
import { fetchBookingHistory } from "../../api/fetch";
import BasicTable from "../../components/utility/basicTable";
import { historyColumns } from "../../components/utility/tableColumns";

export default function BookingHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [columnFilters, setColumnFilters] = useState([]);
  const [page, setPage] = useState(1);
  const [action, setAction] = useState("");
  const [date, setDate] = useState("");

  const getHistory = async () => {
    try {
      const response = await fetchBookingHistory(page, 25, action, date);

      setHistory(response.data.data);
    } catch (error) {
      const errorMessage = "Error: " + error.message;
      setError(errorMessage);
      console.log(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getHistory();
  }, []);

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

  return (
    <div className="bg-white px-4 pb-4 rounded border-gray-200 flex-1 shadow-md mt-2 mx-3">
      <h1 className="text-3xl font-bold text-end text-yellow-600 tracking-wide mb-4 mt-2">
        Booking Logs
      </h1>

      <BasicTable
        data={history}
        columns={historyColumns}
        columnFilters={columnFilters}
        setColumnFilters={setColumnFilters}
      />
    </div>
  );
}
