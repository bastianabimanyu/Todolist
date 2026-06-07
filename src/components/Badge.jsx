export default function Badge({
    text,
    type,
}) {
    const styles = {
        tinggi:
            "bg-red-100 text-red-600",

        sedang:
            "bg-yellow-100 text-yellow-600",

        rendah:
            "bg-green-100 text-green-600",

        selesai:
            "bg-green-100 text-green-700",

        belum:
            "bg-orange-100 text-orange-700",
    };

    return (
        <span
            className={`px-2 py-1 rounded text-xs ${styles[type]}`}
            >
            {text}
        </span>
    );
}