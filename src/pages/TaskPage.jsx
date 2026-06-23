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

            <Card>
                {loading ? (
                    <LoadingMessage message="Loading products..." />
                ) : error ? (
                    <ErrorMessage message={error} />
                ) : products.length === 0 ? (
                    <EmptyState
                        title="No products found"
                        description="Please add some products."
                    />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-800 text-cyan-300">
                                    <th className="px-6 py-4">SKU</th>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4">Stock</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="border-b border-slate-700 hover:bg-slate-800/40"
                                    >
                                        <td className="px-6 py-4 font-semibold text-cyan-300">
                                            {product.sku}
                                        </td>

                                        <td className="px-6 py-4 font-semibold text-white">
                                            {product.name}
                                        </td>

                                        <td className="px-6 py-4 font-semibold text-green-400">
                                            {formatPrice(product.price)}
                                        </td>

                                        <td className="px-6 py-4 font-semibold text-yellow-300">
                                            {product.stockQty}
                                        </td>

                                        <td className="px-6 py-4">
                                            {isAdmin ? (
                                                <div className="flex gap-3">
                                                    <Link
                                                        to={`/products/${product.id}/edit`}
                                                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                                                    >
                                                        Update
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(product.id)
                                                        }
                                                        className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-slate-400">
                                                    View Only
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
};
export default TaskPage;