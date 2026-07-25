import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUploadCloud } from "react-icons/fi";
import api from "../api/axios";

const Upload = () => {
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setMessage("");
      setProgress(0);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Please select a file first.");
      return;
    }

    try {
      setUploading(true);
      setMessage("");

      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await api.post("/upload/file", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percent);
        },
      });

      setMessage("File uploaded successfully.");

      const analysis = response.data;

      setTimeout(() => {
        if (analysis?.id) {
          navigate(`/analysis/${analysis.id}`);
        } else {
          navigate("/dashboard");
        }
      }, 1000);
    } catch (err) {
      console.error(err);

      setMessage(
        err.response?.data?.detail ||
          "Upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Upload Malware Sample
        </h1>

        <div className="bg-slate-800 rounded-xl shadow-lg p-8">

          <label
            className="border-2 border-dashed border-slate-600 rounded-xl
            flex flex-col items-center justify-center
            h-72 cursor-pointer hover:border-blue-500 transition"
          >

            <FiUploadCloud size={70} className="text-blue-400 mb-4" />

            <p className="text-lg">
              Click to select an executable file
            </p>

            <p className="text-slate-400 mt-2">
              Supported: .exe
            </p>

            <input
              type="file"
              accept=".exe"
              className="hidden"
              onChange={handleFileChange}
            />

          </label>

          {selectedFile && (
            <div className="mt-6 bg-slate-700 p-4 rounded-lg">

              <p className="font-semibold">
                Selected File
              </p>

              <p className="text-blue-300">
                {selectedFile.name}
              </p>

              <p className="text-sm text-slate-300 mt-1">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>

            </div>
          )}

          {uploading && (
            <div className="mt-6">

              <div className="w-full bg-slate-700 rounded-full h-4">

                <div
                  className="bg-blue-500 h-4 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />

              </div>

              <p className="mt-2">
                Uploading... {progress}%
              </p>

            </div>
          )}

          {message && (
            <div className="mt-6 text-center">

              <p className="text-green-400">
                {message}
              </p>

            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={uploading}
            className="mt-8 w-full bg-blue-600 hover:bg-blue-700
            py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {uploading ? "Uploading..." : "Upload File"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default Upload;