import { useEffect, useState } from 'react';

const [tasks, setTasks] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');
async function loadTasks() {
    try {
        setLoading(true);
        setError('');
        const data = await getTasks();
        setTasks(
                Array.isArray(data) ? data : []
        );
        } catch (err) {
            setError(
                err?.message ||
                'Failed to load Tasks'
            );
            setTasks([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadTasks();
    }, []);

    async function handleDelete(id) {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this product?'
        );

        if (!confirmDelete) return;

        try {
            await deleteTasks(id);
            await loadTasks();
        } catch (err) {
            alert(
                err?.message ||
                'Failed to delete tasks'
            );
        }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-bold text-cyan-400">
                        Tasks
                    </h2>

                    <p className="mt-2 text-lg text-white">
                        {tasks.length} Tasks(s) loaded from the backend API.
                    </p>
                </div>
                    <Link
                        to="/tasks/new"
                        className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                    >
                        + Add Tasks
                    </Link>
            </div>

      {loading ? (
        <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-6 text-cyan-200">
          Loading tasks...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-600 bg-red-950/80 p-6 text-red-200">
          {error}
        </div>
      ) : tasks.length === 0 ? (
        <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-6 text-slate-300">
          <h3 className="text-xl font-semibold text-white">No tasks found</h3>
          <p className="mt-2">Create a new task to get started.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-950/80">
          <table className="min-w-full divide-y divide-slate-700 text-left text-sm text-slate-200">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-800/40">
                  <td className="px-6 py-4 font-medium text-white">{task.title}</td>
                  <td className="px-6 py-4 text-slate-300">{task.description}</td>
                  <td className="px-6 py-4 text-slate-200">{task.status}</td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => handleDelete(task.id)}
                      className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TaskPage;