import { useState } from "react";

export default function ChatInput({ onSubmit }) {
    const [name, setName] = useState("");
    const [text, setText] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !text) return;
        onSubmit({ name, text, image });
        setText("");
        setImage(null);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl shadow-lg w-full max-w-md mx-auto mt-4 flex flex-col gap-3">
            <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border rounded-lg p-2 text-gray-700 focus:outline-none"
            />
            <textarea
                placeholder="Describe your issue..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="border rounded-lg p-2 text-gray-700 focus:outline-none min-h-[80px]"
            />
            <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="text-sm text-gray-500"
            />
            <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
                Submit Complaint
            </button>
        </form>

    );
}
