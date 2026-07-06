// COMPONENT: Home Page
// PURPOSE: This is the application's main Server Component.
// It simply displays the page title and renders the
// TaskBoard component, which contains all interactive logic.
// TYPE: Server Component
// PROPS: None


import TaskBoard from "@/components/TaskBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex justify-center p-10">
      <div className="w-full max-w-3xl">
        <h1 className="text-5xl font-black text-center text-cyan-400 mb-8">
          Productivity Task Manager
        </h1>

        <TaskBoard />
      </div>
    </main>
  );
}