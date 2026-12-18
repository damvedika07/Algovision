
export async function explainAlgorithm(algorithmName) {
  const response = await fetch("/api/explain", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ algorithmName }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to generate explanation");
  }

  return data.explanation;
}
