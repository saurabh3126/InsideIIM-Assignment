import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchBackend = async () => {
      try {
        const response = await api.get("/");
        setMessage(response.data.message);
      } catch (error) {
        console.error(error);
        setMessage("Backend connection failed!");
      }
    };

    fetchBackend();
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold mb-6">
        AI Investment Research Agent
      </h1>

      <p className="text-xl">{message}</p>
    </div>
  );
}

export default App;