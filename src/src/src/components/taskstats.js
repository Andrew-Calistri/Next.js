// COMPONENT: TaskStats
// PURPOSE:
// Displays live statistics about the task list including:
// - total tasks
// - active tasks
// - completed tasks
// Also provides a button to clear all completed tasks.
//
// This component does NOT calculate state itself.
// It receives pre-computed values from TaskBoard.
//
// TYPE: Client Component
//
// PROPS:
// total             - total number of tasks
// active            - number of incomplete tasks
// completed         - number of completed tasks
// onClearCompleted  - callback to remove completed tasks
// ══════════════════════════════════════════════════════

"use client";

export default function TaskStats({
  total,
  active,
  completed,
  onClearCompleted,
}) {

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 mb-6 flex items-center justify-between">

      {/* ───────────────────────────────────────────────
          DERIVED DISPLAY VALUES
          These values are NOT computed here because they
          already exist in TaskBoard as derived state.
          Passing them as props keeps this component
          "pure" and reusable.
      ─────────────────────────────────────────────── */}

      <div className="text-sm text-slate-300 space-x-4">
        <span>Total: <strong>{total}</strong></span>
        <span>Active: <strong>{active}</strong></span>
        <span>Done: <strong>{completed}</strong></span>
      </div>

      {/* ───────────────────────────────────────────────
          CONDITIONAL UI BEHAVIOR
          We disable the button when there are no completed
          tasks to prevent meaningless clicks.
      ─────────────────────────────────────────────── */}

      <button
        onClick={onClearCompleted}
        disabled={completed === 0}
        className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors
          ${
            completed === 0
              ? "bg-slate-600 text-slate-400 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600 text-white"
          }
        `}
      >
        Clear Completed
      </button>
    </div>
  );
}