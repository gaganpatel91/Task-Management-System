import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const DeveloperContext = createContext();

export const DeveloperProvider = ({ children }) => {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch developers if admin is logged in
  useEffect(() => {
    const fetchDevelopers = async () => {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        console.warn("No admin token found, skipping fetch");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await axios.get(
          "http://localhost:4000/api/admin/developers",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setDevelopers(res.data);
      } catch (err) {
        console.error("❌ Error fetching developers:", err.response?.data || err.message);
        setError(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDevelopers();
  }, []);

  // Add a developer locally (optional: can be synced with backend)
  const addDeveloper = (newDev) => {
    setDevelopers((prev) => [...prev, newDev]);
  };

  return (
    <DeveloperContext.Provider value={{ developers, addDeveloper, loading, error }}>
      {children}
    </DeveloperContext.Provider>
  );
};
