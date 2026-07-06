// COMPONENT: TaskList
// PURPOSE:
// Displays the list of tasks that should currently be
// visible based on the selected filter.
//
// This component does not own any state. It simply
// receives data from TaskBoard and passes individual
// tasks down to TaskCard.
//
// TYPE: Client Component
//
// PROPS:
// tasks - array of tasks to display
// onToggle - callback used when a task is toggled
// onDelete - callback used when a task is deleted
// ══════════════════════════════════════════════════════

"use client";

import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <div className="space-y-3">

      {/* 
        Conditional rendering:
        If there are no tasks after filtering, display
        a helpful message instead of an empty list.
      */}
      {tasks.length === 0 ? (
        <div className="text-center text-slate-400 py-8">
          No tasks to display.
        </div>
      ) : (
        <>
          {/*
            map() transforms the task array into an array
            of React components.

            React expects a NEW array of elements to render.
            Each TaskCard receives its own task data and
            callback functions.

            The key prop helps React identify which item
            changed, allowing efficient updates instead of
            recreating every task on each render.
          */}
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              done={task.done}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </>
      )}
    </div>
  );
}