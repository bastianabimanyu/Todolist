import { useState } from "react";

export default function TaskForm({
    onSubmit,
    initialData,
}) {
    const [form, setForm] = useState(
    initialData || {
        title: "",
        category: "",
        description: "",
        date: "",
        priority: "",
        deadline: "",
        notes: "",
        status: false,
    }
);

    const handleChange = (e) => {
    const { name, value } = e.target;
        setForm({
            ...form,
            [name]:
            name === "status"
                ? value === "true"
                : value,
        });
    };

    const submitHandler = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
        alert("Judul Tugas wajib diisi");
        return;
    }

    if (!form.category) {
        alert("Kategori wajib dipilih");
        return;
    }

    if (!form.date) {
        alert("Tanggal wajib diisi");
        return;
    }

    if (!form.priority) {
        alert("Prioritas wajib dipilih");
        return;
    }

    if (!form.deadline) {
        alert("Deadline wajib diisi");
        return;
    }

    onSubmit(form);
    };

    return (
        <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded-xl shadow"
        >
            <div className="grid md:grid-cols-2 gap-5">
                <input
                name="title"
                placeholder="Judul tugas"
                value={form.title}
                onChange={handleChange}
                className="border p-3 rounded"
                />

                <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="border p-3 rounded"
                >
                <option value="">
                    Pilih kategori
                </option>

                <option>
                    Pekerjaan
                </option>

                <option>
                    Belajar
                </option>

                <option>
                    Kesehatan
                </option>

                </select>

            </div>

            <textarea
                name="description"
                placeholder="Deskripsi"
                value={form.description}
                onChange={handleChange}
                className="border p-3 rounded w-full mt-5"
            />

            <div className="grid md:grid-cols-3 gap-5 mt-5">

                <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="border p-3 rounded"
                />

                <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="border p-3 rounded"
                >
                <option value="">
                    Prioritas
                </option>

                <option>
                    Tinggi
                </option>

                <option>
                    Sedang
                </option>

                <option>
                    Rendah
                </option>

                </select>

                <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                className="border p-3 rounded"
                />

            </div>

            <textarea
                name="notes"
                placeholder="Catatan"
                value={form.notes}
                onChange={handleChange}
                className="border p-3 rounded w-full mt-5"
            />

    <div className="mt-5">

        <label className="block mb-2 font-medium">
            Status Tugas
        </label>

        <select
            name="status"
            value={form.status.toString()}
            onChange={handleChange}
            className="border p-3 rounded w-full"
        >
            <option value="false">
            Belum Selesai
            </option>

            <option value="true">
            Selesai
            </option>
        </select>
    </div>

            <button
                className="bg-violet-600 text-white px-6 py-3 rounded-lg mt-5"
            >
                Simpan Tugas
            </button>
        </form>
    );
}