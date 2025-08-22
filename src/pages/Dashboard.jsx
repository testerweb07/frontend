import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [docs, setDocs] = useState([]);
  const role = localStorage.getItem("role");

  useEffect(() => {
    API.get("/documents")
      .then((res) => setDocs(res.data))
      .catch((err) => console.error("Error fetching docs:", err));
  }, []);

  const handleAction = async (id, endpoint, status) => {
    try {
      await API.put(`/documents/${id}/${endpoint}`, { status });
      alert("Action successful!");
      window.location.reload();
    } catch (err) {
      alert("Failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Dashboard ({role})</h2>

        {role === "Faculty" && (
          <a href="/upload" className="text-blue-600 underline">
            Upload Document
          </a>
        )}

        <table className="w-full border mt-4">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Title</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">File</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {docs.map((doc) => (
              <tr key={doc._id}>
                <td className="border p-2">{doc.title}</td>
                <td className="border p-2">{doc.status}</td>
                <td className="border p-2">
                  <a
                    href={`http://localhost:5000/uploads/${doc.filename}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                </td>
                <td className="border p-2">
                  {role === "HoD" && (
                    <>
                      <button
                        onClick={() =>
                          handleAction(doc._id, "review", "Approved")
                        }
                        className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() =>
                          handleAction(doc._id, "review", "Rejected")
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {role === "Admin" && (
                    <>
                      <button
                        onClick={() =>
                          handleAction(doc._id, "final", "Approved")
                        }
                        className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                      >
                        Final Approve
                      </button>
                      <button
                        onClick={() =>
                          handleAction(doc._id, "final", "Rejected")
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Final Reject
                      </button>
                    </>
                  )}

                  {role === "Faculty" && <span>Waiting for Review</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
