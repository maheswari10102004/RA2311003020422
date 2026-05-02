const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";

export async function Log(level, packageName, message) {
  try {
    const token = import.meta.env.VITE_ACCESS_TOKEN;

    await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        stack: "frontend",
        level,
        package: packageName,
        message
      })
    });
  } catch (err) {
    console.error("Log error:", err);
  }
}