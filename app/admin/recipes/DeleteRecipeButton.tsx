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

  function startHold() {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    setHolding(true);
    holdTimer.current = setTimeout(() => { setHeld(true); setHolding(false); }, 1100);
  }

  function cancelHold() {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    setHolding(false);
  }

  useEffect(() => () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => { setShowConfirm(true); setHeld(false); setHolding(false); }}
        className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
      >
        Delete
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-gray-900">
              Delete recipe?
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Are you sure you want to delete this recipe? This action cannot
              be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => { cancelHold(); setShowConfirm(false); }}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <div className="flex flex-col items-end gap-2">
                {!held ? (
                  <button type="button" onPointerDown={startHold} onPointerUp={cancelHold} onPointerLeave={cancelHold} onPointerCancel={cancelHold} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setHeld(true); setHolding(false); } }} className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2">
                    <span className="block">Press and hold to unlock</span>
                    {holding && <span aria-hidden="true" className="recipe-hold-progress mt-1 block" />}
                  </button>
                ) : (
                  <form action={deleteRecipe}>
                    <input type="hidden" name="id" value={recipeId} />
                    <button type="submit" className="rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800">Confirm delete</button>
                  </form>
                )}
                <p className="text-xs text-gray-500" aria-live="polite">{held ? "Confirmation unlocked." : "Hold for 1.1 seconds, or press Enter/Space."}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
