import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createFlag } from "../api/flags";

export default function CreateFlag() {
  const [key, setKey] = useState("");
  const [enabled, setEnabled] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createFlag({ key, enabled });
      navigate("/"); // go back to dashboard
    } catch (err) {
      alert("Error creating flag: " + err.message);
    }
  };

  return (
    <div>
      <h1>Create Feature Flag</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Key:</label>
          <input
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Enabled:</label>
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
