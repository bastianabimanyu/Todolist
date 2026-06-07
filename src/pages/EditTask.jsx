import {
    useParams,
    useNavigate,
} from "react-router-dom";

import useTasks from "../hooks/useTasks";
import TaskForm from "../components/TaskForm";

export default function EditTask() {
    const { id } = useParams();

    const navigate =
    useNavigate();

    const [tasks, setTasks] =
        useTasks();

    const task = tasks.find(
        (item) => item.id === id
    );

    const updateTask = (
        updatedData
    ) => {
    setTasks(
        tasks.map((item) =>
            item.id === id
            ? {
                ...item,
                ...updatedData,
            }
            : item
        )
    );

        navigate("/data");
    };

    if (!task)
    return (
        <h1>Data tidak ditemukan</h1>
    );

    return (
        <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-8">
            Edit Tugas
        </h1>

        <TaskForm
            initialData={task}
            onSubmit={updateTask}
        />
        </div>
    );
}