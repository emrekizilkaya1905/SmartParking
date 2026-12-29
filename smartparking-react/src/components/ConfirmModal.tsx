import { useId, type RefObject } from 'react'

type ConfirmModalProps = {
  dialogRef: RefObject<HTMLDialogElement | null>
  space: string
  onConfirm: () => void
}

export default function ConfirmModal({ dialogRef, space, onConfirm }: ConfirmModalProps) {
  const titleId = useId()
  const messageId = useId()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={messageId}
      className="m-auto w-96 max-w-[90vw] rounded-xl bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-950/60"
    >
      <h3 id={titleId} className="text-xl font-semibold">Space {space}</h3>
      <p id={messageId} className="mt-2">Mark this parking space as repaired?</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          className="cursor-pointer rounded-lg border border-slate-400 px-4 py-2 hover:bg-slate-100"
          onClick={() => dialogRef.current?.close()}
        >
          Close
        </button>
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
          onClick={() => {
            dialogRef.current?.close()
            onConfirm()
          }}
        >
          Confirm
        </button>
      </div>
    </dialog>
  )
}
