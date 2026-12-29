import { parkingData } from '../data/parkingData'

export default function ParkingTable() {
  // All sample check-ins are from the same day and use HH:mm.
  const recentRecords = [...parkingData]
    .sort((a, b) => b.checkIn.localeCompare(a.checkIn))
    .slice(0, 5)

  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <caption className="p-5 text-left text-lg font-semibold">Recent activity</caption>
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th scope="col" className="px-5 py-3">License plate</th>
            <th scope="col" className="px-5 py-3">Check-in time</th>
            <th scope="col" className="px-5 py-3">Space</th>
            <th scope="col" className="px-5 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {recentRecords.map((record) => (
            <tr key={record.id}>
              <th scope="row" className="px-5 py-3 font-medium">{record.plate}</th>
              <td className="px-5 py-3">{record.checkIn}</td>
              <td className="px-5 py-3">Space {record.space}</td>
              <td className="px-5 py-3">{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
