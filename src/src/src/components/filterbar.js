// COMPONENT: FilterBar
// PURPOSE:
// Provides UI controls to change which tasks are visible:
// All, Active, or Done.
//
// This component does NOT filter data itself.
// It only updates the "filter state" stored in TaskBoard.
//
// TYPE: Client Component
//
// PROPS:
// filter    - current selected filter value
// setFilter - state setter function from TaskBoard
// ══════════════════════════════════════════════════════

"use client";

export default function FilterBar({ filter, setFilter }) {

  // Helper function to determine button styling
  // based on whether it is the active filter.
  //
  // This is derived UI logic, not stored state.
  function getButtonClass(name) {
    return filter === name
      ? "bg-cyan-500 text-white"
      : "bg-slate-700 text-slate-300 hover:bg-slate-600";
  }

  return (
    <div className="flex gap-2 mb-6">

      {/* 
        Each button updates shared state in TaskBoard.

        This is "lifting state up":
        FilterBar does not own the filter value.
        TaskBoard owns it and passes both:
        - current value (filter)
        - updater function (setFilter)
      */}

      <button
        onClick={() => setFilter("all")}
        className={`px-3 py-2 rounded-md text-sm font-medium transition ${getButtonClass("all")}`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`px-3 py-2 rounded-md text-sm font-medium transition ${getButtonClass("active")}`}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("done")}
        className={`px-3 py-2 rounded-md text-sm font-medium transition ${getButtonClass("done")}`}
      >
        Done
      </button>
    </div>
  );
}