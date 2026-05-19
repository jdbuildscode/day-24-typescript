import { useState } from 'react'

// TypeScript interfaces — define the shape of your data
interface User {
  id: number
  name: string
  age: number
  role: string
  active: boolean
}

interface Task {
  id: number
  text: string
  completed: boolean
  priority: "low" | "medium" | "high"
}

function App() {
  // TypeScript knows exactly what type these are
  const [users] = useState<User[]>([
    { id: 1, name: "JD Builds", age: 28, role: "Frontend Dev", active: true },
    { id: 2, name: "Alice Chen", age: 25, role: "UI Designer", active: true },
    { id: 3, name: "Bob Smith", age: 32, role: "Backend Dev", active: false },
  ])

  const [tasks, setTasks] = useState<Task[]>([])
  const [taskInput, setTaskInput] = useState<string>("")
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium")

  function addTask(): void {
    if (taskInput.trim() === "") return

    const newTask: Task = {
      id: Date.now(),
      text: taskInput,
      completed: false,
      priority: priority
    }

    setTasks([...tasks, newTask])
    setTaskInput("")
  }

  function toggleTask(id: number): void {
    setTasks(tasks.map(function(task) {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }
      return task
    }))
  }

  function deleteTask(id: number): void {
    setTasks(tasks.filter(function(task) {
      return task.id !== id
    }))
  }

  function getPriorityColor(priority: "low" | "medium" | "high"): string {
    if (priority === "high") return "text-red-400"
    if (priority === "medium") return "text-yellow-400"
    return "text-green-400"
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-green-400 mb-2">TypeScript Demo</h1>
        <p className="text-gray-400 mb-10">Typed JavaScript in action</p>

        {/* USERS TABLE */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-blue-400 mb-4">Users (typed with interface)</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 text-gray-400 text-sm">Name</th>
                  <th className="text-left py-3 text-gray-400 text-sm">Age</th>
                  <th className="text-left py-3 text-gray-400 text-sm">Role</th>
                  <th className="text-left py-3 text-gray-400 text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map(function(user: User) {
                  return (
                    <tr key={user.id} className="border-b border-gray-800">
                      <td className="py-3 text-white">{user.name}</td>
                      <td className="py-3 text-gray-400">{user.age}</td>
                      <td className="py-3 text-gray-400">{user.role}</td>
                      <td className="py-3">
                        <span className={user.active ? "text-green-400" : "text-red-400"}>
                          {user.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* TASK MANAGER */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-blue-400 mb-4">Task Manager (typed)</h2>

          <div className="flex gap-3 mb-6">
            <input
              type="text"
              placeholder="Add a task..."
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
              className="flex-1 bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg outline-none focus:border-green-400 transition-colors"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
              className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button
              onClick={addTask}
              className="bg-green-400 text-gray-950 px-6 py-2 rounded-lg font-bold hover:bg-green-300 transition-colors"
            >
              Add
            </button>
          </div>

          {tasks.length === 0 && (
            <p className="text-gray-500 text-center py-8">No tasks yet. Add one above.</p>
          )}

          <div className="flex flex-col gap-2">
            {tasks.map(function(task: Task) {
              return (
                <div
                  key={task.id}
                  className="flex items-center gap-3 bg-gray-800 rounded-lg px-4 py-3"
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-4 h-4 accent-green-400 cursor-pointer"
                  />
                  <span className={task.completed ? "flex-1 line-through text-gray-500" : "flex-1 text-white"}>
                    {task.text}
                  </span>
                  <span className={`text-xs font-bold ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-gray-500 hover:text-red-400 transition-colors"
                  >✕</button>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </div>
  )
}

export default App