import { useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("file", file);

    try {
      await API.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Document uploaded successfully!");
      setTitle("");
      setFile(null);
    } catch (err) {
      alert("Upload failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <Navbar />
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <form
          onSubmit={handleUpload}
          className="bg-white p-6 rounded shadow w-96"
        >
          <h2 className="text-xl mb-4">Upload Document</h2>
          <input
            type="text"
            placeholder="Title"
            className="w-full mb-2 border p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="file"
            className="w-full mb-4"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button className="w-full bg-green-500 text-white py-2 rounded">
            Upload
          </button>
        </form>
      </div>
    </div>
  );
}
