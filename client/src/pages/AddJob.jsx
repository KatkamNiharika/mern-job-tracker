import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API, { getErrorMessage } from "../services/api";
import JobForm from "../components/JobForm";

function AddJob() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (formData) => {
    setError("");
    try {
      await API.post("/jobs", formData);
      navigate("/dashboard");
    } catch (err) {
      setError(getErrorMessage(err, "Failed to add application"));
    }
  };

  return (
    <JobForm
      title="Add application"
      submitLabel="Save application"
      savingLabel="Saving..."
      onSubmit={handleSubmit}
      error={error}
    />
  );
}

export default AddJob;
