// src/lib/api.ts

const API_BASE_URL = "http://127.0.0.1:8000";

export const aiChat = async (message: string, history: any[] = []) => {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, history }),
  });

  if (!response.ok) {
    throw new Error("Failed to communicate with AI");
  }

  return response.json();
};

export const submitIncident = async (incidentData: any) => {
  const response = await fetch(`${API_BASE_URL}/report`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(incidentData),
  });

  if (!response.ok) {
    throw new Error("Failed to submit incident");
  }

  return response.json();
};

// Add this to the bottom of src/lib/api.ts
export const fetchMapIncidents = async () => {
  // Notice the exact path matches what you set in main.py earlier
  const response = await fetch(`${API_BASE_URL}/api/v1/map`);
  if (!response.ok) {
    throw new Error("Failed to fetch map data");
  }
  return response.json();
};