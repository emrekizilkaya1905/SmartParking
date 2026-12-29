import { parkingData } from '../data/parkingData'

export default function ParkingTable() {
  // All sample check-ins are from the same day and use HH:mm.
  const recentRecords = [...parkingData]
    .sort((a, b) => b.checkIn.localeCompare(a.checkIn))
    .slice(0, 5)

  return (
    <div
      role="region"
      aria-labelledby="activity-caption"
      tabIndex={0}
      className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-blue-700"
    >
      <table className="w-full text-left text-sm whitespace-nowrap">
        <caption id="activity-caption" className="p-5 text-left text-lg font-semibold">Recent activity</caption>
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th scope="col" className="px-3 py-3 sm:px-5">License plate</th>
            <th scope="col" className="px-3 py-3 sm:px-5">Check-in time</th>
            <th scope="col" className="px-3 py-3 sm:px-5">Space</th>
            <th scope="col" className="px-3 py-3 sm:px-5">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {recentRecords.map((record) => (
            <tr key={record.id}>
              <th scope="row" className="px-3 py-3 sm:px-5 font-medium">{record.plate}</th>
              <td className="px-3 py-3 sm:px-5">{record.checkIn}</td>
              <td className="px-3 py-3 sm:px-5">Space {record.space}</td>
              <td className="px-3 py-3 sm:px-5">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                    record.status === 'Active'
                      ? 'bg-green-100 text-green-900'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  {record.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
