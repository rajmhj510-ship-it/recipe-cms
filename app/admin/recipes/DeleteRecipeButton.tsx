"use client";

import { useEffect, useRef, useState } from "react";

type DeleteRecipeButtonProps = {
  recipeId: number;
  deleteRecipe: (formData: FormData) => void | Promise<void>;
};

export default function DeleteRecipeButton({
  recipeId,
  deleteRecipe,
}: DeleteRecipeButtonProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [held, setHeld] = useState(false);
  const [holding, setHolding] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogWasOpened = useRef(false);

  function startHold() {
    if (held) return;
    if (holdTimer.current) clearTimeout(holdTimer.current);
    setHolding(true);
    holdTimer.current = setTimeout(() => {
      holdTimer.current = null;
      setHeld(true);
      setHolding(false);
    }, 1100);
  }

  function cancelHold() {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    setHolding(false);
  }

  useEffect(() => {
    if (showConfirm) {
      dialogWasOpened.current = true;
      cancelRef.current?.focus();
    } else if (dialogWasOpened.current) {
      dialogWasOpened.current = false;
      triggerRef.current?.focus();
    }
  }, [showConfirm]);

  useEffect(() => {
    if (held && showConfirm) confirmRef.current?.focus();
  }, [held, showConfirm]);

  useEffect(() => () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
  }, []);

  function handleDialogKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      cancelHold();
      setShowConfirm(false);
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setHeld(false);
          setHolding(false);
          setShowConfirm(true);
        }}
        className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
      >
        Delete
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-recipe-title"
            aria-describedby="delete-recipe-description"
            onKeyDown={handleDialogKeyDown}
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          >
            <h2 id="delete-recipe-title" className="text-lg font-semibold text-gray-900">
              Delete recipe?
            </h2>

            <p id="delete-recipe-description" className="mt-2 text-sm text-gray-600">
              Are you sure you want to delete this recipe? This action cannot
              be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                ref={cancelRef}
                type="button"
                onClick={() => {
                  cancelHold();
                  setShowConfirm(false);
                }}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <div className="flex flex-col items-end gap-2">
                {!held ? (
                  <button
                    type="button"
                    onPointerDown={startHold}
                    onPointerUp={cancelHold}
                    onPointerLeave={cancelHold}
                    onPointerCancel={cancelHold}
                    onKeyDown={(event) => {
                      if (
                        !event.repeat &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        startHold();
                      }
                    }}
                    onKeyUp={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        cancelHold();
                      }
                    }}
                    onBlur={cancelHold}
                    className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                  >
                    <span className="block">Press and hold to unlock</span>
                    {holding && (
                      <span
                        aria-hidden="true"
                        className="recipe-hold-progress mt-1 block"
                      />
                    )}
                  </button>
                ) : (
                  <form action={deleteRecipe}>
                    <input type="hidden" name="id" value={recipeId} />
                    <button
                      ref={confirmRef}
                      type="submit"
                      className="rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
                    >
                      Confirm delete
                    </button>
                  </form>
                )}
                <p className="text-xs text-gray-500" aria-live="polite">
                  {held
                    ? "Confirmation unlocked."
                    : "Hold for 1.1 seconds using pointer, Enter, or Space."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
