import { Link } from "react-router-dom";
import Badge from "./Badge";

export default function TaskTable({
    tasks,
    deleteTask,
}) {
    return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
            <thead className="bg-gray-50">
                <tr>
                    <th className="p-4 text-left">
                        No
                    </th>

                    <th className="p-4 text-left">
                        Judul Tugas
                    </th>

                    <th className="p-4 text-left">
                        Kategori
                    </th>

                    <th className="p-4 text-left">
                        Prioritas
                    </th>

                    <th className="p-4 text-left">
                        Deadline
                    </th>

                    <th className="p-4 text-left">
                        Status
                    </th>

                    <th className="p-4 text-center">
                        Aksi
                    </th>
                </tr>
            </thead>

            <tbody>
            {tasks.length === 0 ? (
                <tr>
                    <td
                        colSpan="7"
                        className="text-center p-8 text-gray-500"
                    >
                        Belum ada data tugas
                    </td>
                </tr>
                ) : (
                    tasks.map(
                        (task, index) => (
                        <tr
                        key={task.id}
                        className="border-t hover:bg-gray-50"
                        >
                            <td className="p-4">
                                {index + 1}
                            </td>

                            <td className="p-4 font-medium">
                                {task.title}
                            </td>

                            <td className="p-4">
                                {task.category}
                            </td>

                            <td className="p-4">
                                <Badge
                                    text={task.priority}
                                    type={task.priority.toLowerCase()}
                                />
                            </td>

                            <td className="p-4">
                                {task.deadline}
                            </td>

                            <td className="p-4">
                                <Badge
                                text={
                                    task.status
                                    ? "Selesai"
                                    : "Belum Selesai"
                                }
                                type={
                                    task.status
                                    ? "selesai"
                                    : "belum"
                                }
                                />
                            </td>

                            <td className="p-4">
                                <div className="flex justify-center gap-2">

                                    <Link
                                    to={`/edit/${task.id}`}
                                    className="px-3 py-2 rounded-lg border text-violet-600 hover:bg-violet-50"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                    onClick={() =>
                                        deleteTask(task.id)
                                    }
                                    className="px-3 py-2 rounded-lg border text-red-500 hover:bg-red-50"
                                    >
                                    Hapus
                                    </button>

                                    </div>
                                </td>
                            </tr>
                        )
                    )
                )}
            </tbody>
        </table>
    </div>
    );
}