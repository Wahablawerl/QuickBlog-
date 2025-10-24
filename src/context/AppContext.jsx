import { useState, useEffect, useMemo } from "react";
import api from "../lib/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AppContext } from "./coreContext";

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(
    () => localStorage.getItem("token") || null
  );
  const [blogs, setBlogs] = useState([]);
  const [input, setInput] = useState("");

  const fetchBlogs = async () => {
    try {
      const { data } = await api.get("/api/blog/all");
      if (data?.success) setBlogs(data.blogs || []);
      else toast.error(data?.message || "Failed to fetch blogs");
    } catch (error) {
      toast.error(error?.message || "Network error");
    }
  };

  useEffect(() => {
    fetchBlogs();
    // ensure api uses stored token if present
    if (token) {
      api.defaults.headers.common["Authorization"] = token;
    }
  }, [token]);

  const value = useMemo(
    () => ({ navigate, token, setToken, blogs, setBlogs, input, setInput }),
    [navigate, token, blogs, input]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
