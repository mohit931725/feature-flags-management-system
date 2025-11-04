import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFlagByKey, updateFlag } from "../api/flags";

export default function EditFlag() {
  const { key } = useParams();
  const [enabled, setEnabled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFlag();
  }, []);

  const fetchFlag = async () => {
    try {
      const res = await getFlagByKey(key);
      setEnabled(res.data.enabled);
    } catch (err) {
      alert("Error fetching flag: " + err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateFlag(key, { enabled });
      navigate("/"); // go back to dashboard
    } catch (err) {
      alert("Error updating flag: " + err.message);
    }
  };

  return (
    <div>
      <h1>Edit Feature Flag: {key}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Enabled:</label>
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />
        </div>
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
