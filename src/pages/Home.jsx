import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import useTasks from "../hooks/useTasks";

export default function Home() {
    const [tasks, setTasks] =
        useTasks();

    const navigate = useNavigate();

    const saveTask = (data) => {
    setTasks([
        ...tasks,
        {
            id: crypto.randomUUID(),
            ...data,
            status: false,
        },
    ]);

        navigate("/data");
    };

    return (
        <div className="max-w-7xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8">
            Tambah Tugas
        </h1>

        <TaskForm
            onSubmit={saveTask}
        />
        </div>
    );
}