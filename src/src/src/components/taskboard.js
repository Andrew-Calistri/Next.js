// COMPONENT: TaskBoard
// PURPOSE:
// This component is the "brain" of the application.
// It owns every task and controls how data flows between
// all other components.
//
// Child components never change the task list directly.
// Instead, they notify TaskBoard through callback props.
// TaskBoard then updates its own state and sends the new
// data back down through props.
//
// TYPE: Client Component
//
// PROPS:
// None


"use client";

import { useState, useEffect } from "react";

import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import TaskStats from "./TaskStats";
import FilterBar from "./FilterBar";

export default function TaskBoard() {

  // ───────────────────────────────────────────────
  // TASK STATE
  // ───────────────────────────────────────────────
  //
  // The task list changes over time, so it belongs in state.
  //
  // A lazy initializer is used so localStorage is only read
  // once when the component first loads instead of on every
  // render.
  //
  // Next.js renders components on the server before the
  // browser exists. Since localStorage only exists inside
  // browsers, we first check typeof window.
  //
  // Without this guard, Next.js would throw an error during
  // server-side rendering.
  //
  const [tasks, setTasks] = useState(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // ───────────────────────────────────────────────
  // FILTER STATE
  // ───────────────────────────────────────────────
  //
  // The selected filter (all, active or done) changes
  // independently from the task list, so it deserves
  // its own piece of state.
  //
  const [filter, setFilter] = useState("all");

  // ───────────────────────────────────────────────
  // EFFECT: Save tasks into localStorage
  // ───────────────────────────────────────────────
  //
  // React state disappears after refreshing the page.
  // This effect synchronizes our task list with the
  // browser's localStorage so the data survives refreshes.
  //
  // Dependency array:
  // [tasks]
  //
  // The effect only runs when the task array changes.
  //
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ───────────────────────────────────────────────
  // DERIVED VALUES
  // ───────────────────────────────────────────────
  //
  // These values are calculated from tasks every render.
  // They intentionally are NOT stored in state because
  // storing duplicate information can create bugs if one
  // value updates while another does not.
  //

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(task => task.done).length;

  const activeTasks = totalTasks - completedTasks;

  // Determine which tasks should currently be visible.
  //
  // This depends only on the current filter and task list,
  // so it is derived instead of stored in state.
  //
  let visibleTasks;

  if (filter === "active") {
    visibleTasks = tasks.filter(task => !task.done);
  } else if (filter === "done") {
    visibleTasks = tasks.filter(task => task.done);
  } else {
    visibleTasks = tasks;
  }

  // ───────────────────────────────────────────────
  // HANDLER: Add Task
  // ───────────────────────────────────────────────
  //
  // Spread syntax creates a brand new array.
  //
  // React detects changes by comparing references.
  // Mutating the original array with push() would keep
  // the same reference and can prevent React from
  // recognizing the update.
  //
  function handleAdd(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };

    setTasks([...tasks, newTask]);
  }

  // ───────────────────────────────────────────────
  // HANDLER: Toggle Completion
  // ───────────────────────────────────────────────
  //
  // map() creates a completely new array.
  //
  // Only the clicked task becomes a new object.
  // Every other task is returned unchanged.
  //
  // This immutable update allows React to detect the
  // change and re-render efficiently.
  //
  function handleToggle(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  // ───────────────────────────────────────────────
  // HANDLER: Delete Task
  // ───────────────────────────────────────────────
  //
  // filter() returns a new array that excludes the
  // selected task.
  //
  // The original task array is never modified directly.
  //
  function handleDelete(id) {
    setTasks(
      tasks.filter(task => task.id !== id)
    );
  }

  // ───────────────────────────────────────────────
  // HANDLER: Clear Completed
  // ───────────────────────────────────────────────
  //
  // Removes every completed task at once by keeping
  // only unfinished tasks.
  //
  function handleClearCompleted() {
    setTasks(
      tasks.filter(task => !task.done)
    );
  }

  // ───────────────────────────────────────────────
  // RENDER
  // ───────────────────────────────────────────────

  return (
    <div className="bg-slate-900 rounded-xl p-8 shadow-2xl">

      {/* The form does not own the task list.
          It calls the onAdd callback whenever the
          user submits a valid task title.
          TaskBoard owns the data and performs the update.
      */}
      <AddTaskForm onAdd={handleAdd} />

      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />

      <TaskStats
        total={totalTasks}
        active={activeTasks}
        completed={completedTasks}
        onClearCompleted={handleClearCompleted}
      />

      {/* TaskList receives only the tasks that should
          currently be displayed.
          The filtering logic stays inside TaskBoard so
          there is one clear source of truth.
      */}
      <TaskList
        tasks={visibleTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />

    </div>
  );
}