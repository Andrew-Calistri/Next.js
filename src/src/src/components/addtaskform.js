// COMPONENT: AddTaskForm
// PURPOSE:
// Displays a controlled form that allows the user to
// type a new task and submit it.
//
// This component does NOT own the task list. Its only
// responsibility is collecting user input and notifying
// TaskBoard when a valid task should be added.
//
// TYPE: Client Component
//
// PROPS:
// onAdd - callback function provided by TaskBoard.
//         Called when the user submits a valid task.
// ══════════════════════════════════════════════════════

"use client";

import { useState } from "react";

export default function AddTaskForm({ onAdd }) {

  // ───────────────────────────────────────────────
  // LOCAL STATE
  // ───────────────────────────────────────────────
  //
  // Only this component needs to know what the user
  // is currently typing. Since no other component uses
  // this value, it should stay local instead of being
  // lifted into TaskBoard.
  //
  const [title, setTitle] = useState("");

  // ───────────────────────────────────────────────
  // HANDLE SUBMIT
  // ───────────────────────────────────────────────
  //
  // Runs whenever the form is submitted by either:
  // - clicking the Add Task button
  // - pressing Enter while focused in the input
  //
  function handleSubmit(e) {

    // Prevent the browser's default form submission.
    // Normally a form reloads the page, which would
    // interrupt our React application.
    e.preventDefault();

    // Remove extra spaces before validating.
    const trimmedTitle = title.trim();

    // Ignore blank submissions.
    if (!trimmedTitle) {
      return;
    }

    // Notify the parent component that a new task
    // should be added. TaskBoard owns the task array,
    // so all updates happen there instead of here.
    onAdd(trimmedTitle);

    // Clear the input so the user can immediately
    // begin typing another task.
    setTitle("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 mb-6"
    >
      {/* 
        Controlled input:
        The value displayed always comes from React state.
        Every keystroke updates state through onChange,
        keeping the UI and state synchronized.
      */}
      <input
        type="text"
        placeholder="Enter a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
      />

      <button
        type="submit"
        className="bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-lg font-semibold transition-colors"
      >
        Add Task
      </button>
    </form>
  );
}