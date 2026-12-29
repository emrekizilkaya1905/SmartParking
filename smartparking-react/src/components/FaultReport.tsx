import { useRef } from 'react'
import ConfirmModal from './ConfirmModal'

export type Fault = {
  id: number
  space: string
  description: string
}

type FaultReportProps = {
  fault: Fault
  onResolve: (id: number) => void
}

export default function FaultReport({ fault, onResolve }: FaultReportProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <li className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p><strong>Space {fault.space}:</strong> {fault.description}</p>
      <button
        type="button"
        aria-haspopup="dialog"
        className="shrink-0 cursor-pointer rounded-lg bg-red-700 px-4 py-3 font-semibold text-white hover:bg-red-800"
        onClick={() => dialog.current?.showModal()}
      >
        Mark as resolved
      </button>
      <ConfirmModal
        dialogRef={dialog}
        space={fault.space}
        onConfirm={() => onResolve(fault.id)}
      />
    </li>
  )
}
