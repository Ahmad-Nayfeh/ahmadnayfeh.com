"use client"

import { useEffect, useRef } from "react"

/** Asks once before something that cannot be brought back from here. The safe answer has the focus. */
export default function ConfirmDelete({ title, body, onAnswer }: { title: string; body: string; onAnswer: (yes: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => dialog.current?.showModal(), [])
  return (
    <dialog
      ref={dialog}
      role="alertdialog"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-body"
      onCancel={(e) => {
        e.preventDefault()
        onAnswer(false)
      }}
      onClick={(e) => e.target === e.currentTarget && onAnswer(false)}
      className="on-raised m-auto w-[calc(100%-2*var(--ds-space-4))] max-w-[var(--ds-size-dialog-max)] rounded-sheet bg-ds-raised p-0 text-ds-fg shadow-ds-overlay"
    >
      <div className="p-6">
        <h2 id="confirm-title" dir="auto" className="font-ds-display text-ds-title">
          {title}
        </h2>
        <p id="confirm-body" className="mt-3 text-ds-body text-ds-fg-secondary">
          {body}
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button type="button" autoFocus onClick={() => onAnswer(false)} className="btn btn-secondary">
            إلغاء
          </button>
          <button type="button" onClick={() => onAnswer(true)} className="btn bg-ds-danger text-ds-on-danger">
            حذف
          </button>
        </div>
      </div>
    </dialog>
  )
}
