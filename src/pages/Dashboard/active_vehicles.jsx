import React, { useEffect, useState } from "react";
import { fetchActiveVehicles } from "../../api/fetch";
import Loading from "../../components/PageContent/Loading";
import BasicTable from "../../components/utility/basicTable";
import { activeVehicleColumns } from "../../components/utility/tableColumns";

export default function ActiveVehicles() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [columnFilters, setColumnFilters] = useState([]);

  const getActive = async () => {
    try {
      const response = await fetchActiveVehicles();
      console.log("Res: ", response);
      setData(response.data.data || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getActive();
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
        Active Vehicles
      </h1>

      <BasicTable
        data={data}
        columns={activeVehicleColumns}
        columnFilters={columnFilters}
        setColumnFilters={setColumnFilters}
      />
    </div>
  );
}
