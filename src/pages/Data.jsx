import useTasks from "../hooks/useTasks";
import TaskTable from "../components/TaskTable";

export default function Data() {

    const [tasks, setTasks] =
        useTasks();

    const deleteTask = (id) => {

    const filteredTasks =
        tasks.filter(
            (task) => task.id !== id
        );

        setTasks(filteredTasks);
    };

    return (
        <div className="max-w-7xl mx-auto p-8">

            <h1 className="text-4xl font-bold mb-2">
                Data Tugas
            </h1>

            <p className="text-gray-500 mb-8">
                Berikut adalah daftar semua tugas yang telah dibuat.
            </p>

            <TaskTable
                tasks={tasks}
                deleteTask={deleteTask}
            />
        </div>
    );
}