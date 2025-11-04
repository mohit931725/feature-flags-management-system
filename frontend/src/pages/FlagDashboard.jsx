import React, { useEffect, useState } from "react";
import { getFlags } from "../api/flags";

function FlagDashboard() {
  const [flags, setFlags] = useState([]);

  useEffect(() => {
    getFlags()
      .then(res => {
        console.log("Fetched flags:", res.data);
        setFlags(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Feature Flags Dashboard</h1>
      <table>
        <thead>
          <tr>
            <th>Key</th>
            <th>Enabled</th>
          </tr>
        </thead>
        <tbody>
          {flags.length === 0 ? (
            <tr><td colSpan="2">No flags found</td></tr>
          ) : (
            flags.map(flag => (
              <tr key={flag._id}>
                <td>{flag.key}</td>
                <td>{flag.enabled ? "Yes" : "No"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
  <div className="container">
  {flags.map(flag => (
    <div className="flag-card" key={flag.key}>
      <div className="flag-info">
        <span className="flag-name">{flag.key}</span>
        <span className="flag-status">{flag.enabled ? "Enabled" : "Disabled"}</span>
      </div>
      <label className="toggle">
        <input
          type="checkbox"
          checked={flag.enabled}
          onChange={() => toggleFlag(flag.key, !flag.enabled)}
        />
        <span className="slider"></span>
      </label>
    </div>
  ))}
</div>


}

export default FlagDashboard;
