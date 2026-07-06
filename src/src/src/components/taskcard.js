// COMPONENT: TaskCard
// PURPOSE:
// Displays a single task item and provides UI controls
// to toggle completion and delete the task.
//
// This is a "dumb" or presentational component:
// it does NOT own state. It only receives data and
// sends user actions back up to TaskBoard via callbacks.
//
// TYPE: Client Component
//
// PROPS:
// id        - unique identifier for the task
// title     - text content of the task
// done      - boolean indicating completion state
// onToggle  - callback fired when user toggles task
// onDelete  - callback fired when user deletes task
// ══════════════════════════════════════════════════════

"use client";

export default function TaskCard({ id, title, done, onToggle, onDelete }) {

  // ───────────────────────────────────────────────
  // DERIVED UI STATE (NOT REACT STATE)
  // ───────────────────────────────────────────────
  //
  // This value is derived from props, not stored in
  // useState, because it is not independent data.
  //
  // If "done" changes, React re-renders and this value
  // automatically updates.
  //
  const textStyle = done
    ? "line-through text-slate-500"
    : "text-white";

  return (
    <div className="flex items-center justify-between bg-slate-800 px-4 py-3 rounded-lg border border-slate-700">

      {/* Task title with conditional styling */}
      <span className={textStyle}>
        {title}
      </span>

      <div className="flex gap-2">

        {/* 
          Toggle button:
          We pass the id upward so TaskBoard knows which
          task to update.

          This is "lifting state up":
          child triggers event → parent updates state →
          parent re-renders children.
        */}
        <button
          onClick={() => onToggle(id)}
          className="px-3 py-1 text-sm bg-yellow-500 hover:bg-yellow-600 rounded-md"
        >
          Toggle
        </button>

        {/* 
          Delete button:
          Sends the id upward so TaskBoard can remove
          this task from its array using filter().
        */}
        <button
          onClick={() => onDelete(id)}
          className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 rounded-md"
        >
          Delete
        </button>
      </div>
    </div>
  );
}