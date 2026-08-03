import { useEffect, useState } from "react";
import { fetchSensorHistory, SensorHistoryPoint } from "@/lib/api";

const RecentSensorTable = () => {
  const [data, setData] = useState<SensorHistoryPoint[]>([]);

  const loadData = async () => {
    try {
      const history = await fetchSensorHistory();
      setData(history.slice().reverse().slice(0, 10));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();

    const interval = setInterval(loadData, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">

      <h2 className="text-xl font-semibold mb-5">
        📋 Recent Sensor Readings
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="border-b">

            <tr className="text-left">

              <th className="py-3">Time</th>

              <th className="py-3">Temperature</th>

              <th className="py-3">Humidity</th>

            </tr>

          </thead>

          <tbody>

            {data.map((item, index) => (

              <tr
                key={index}
                className="border-b border-border hover:bg-muted/30"
              >

                <td className="py-3">
                  {item.time}
                </td>

                <td className="py-3 font-medium">
                  {item.temperature} °C
                </td>

                <td className="py-3 font-medium">
                  {item.humidity} %
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default RecentSensorTable;