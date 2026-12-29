type ParkingRecord = {
  id: number
  plate: string
  checkIn: string
  space: string
  status: 'Active' | 'Completed'
}

export const parkingData: ParkingRecord[] = [
  { id: 1, plate: 'ABC-123', checkIn: '14:22', space: '04', status: 'Active' },
  { id: 2, plate: 'XYZ-987', checkIn: '14:05', space: '19', status: 'Active' },
  { id: 3, plate: 'KML-442', checkIn: '13:58', space: '12', status: 'Completed' },
  { id: 4, plate: 'LZX-757', checkIn: '11:23', space: '11', status: 'Active' },
  { id: 5, plate: 'ULL-147', checkIn: '10:57', space: '01', status: 'Active' },
]
