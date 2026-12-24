export async function api<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const res = await fetch(`/api/backend${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message ?? "Request Failed");
  return data as T;
}

export type appointment = {
  _id: string;
  patientName: string;
  doctorName: string;
  date: string;
  status: "pending" | "accepted" | "rejected" | "completed" | "cancelled";
};
