import React, { useEffect, useState } from "react";
import { Mosaic } from "react-loading-indicators";
import { fetchHistory } from "../../api/fetch";
import { useParams } from "react-router-dom";
import { formatDateTime } from "../../components/utility/useDateFormatter";

export default function ShowHistory() {
  const { id } = useParams();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getHistory = async () => {
    try {
      const response = await fetchHistory(id);
      console.log("History response: ", response);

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
        History Record
      </h1>

      {/* Summary */}
      <div className="bg-gray-50 rounded p-4 mb-6 border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Booking</p>
            <p className="font-semibold">{history.booking_no}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Action</p>
            <p className="font-semibold capitalize">
              {history.action?.replaceAll("_", " ")}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Performed By</p>
            <p className="font-semibold">{history.performed_by}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Date</p>
            <p className="font-semibold">
              {formatDateTime(history.created_at)}
            </p>
          </div>
        </div>
      </div>

      {/* Before / After */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Old Data */}
        <div className="bg-red-50 rounded p-4 border border-red-100">
          <h3 className="text-lg font-semibold text-red-700 mb-3">
            Previous Values
          </h3>

          {history.old_data &&
            Object.entries(history.old_data).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b py-2">
                <span className="font-medium">{key}</span>

                <span>{String(value)}</span>
              </div>
            ))}
        </div>

        {/* New Data */}
        <div className="bg-green-50 rounded p-4 border border-green-100">
          <h3 className="text-lg font-semibold text-green-700 mb-3">
            New Values
          </h3>

          {history.new_data &&
            Object.entries(history.new_data).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b py-2">
                <span className="font-medium">{key}</span>

                <span>{String(value)}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
