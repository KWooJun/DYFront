export async function fetcher<T>(url: string): Promise<T> {
  const token = localStorage.getItem('token');

  const res = await fetch(url, {
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error(errorData.error || 'An error occurred while fetching the data.');
    throw error;
  }

  return res.json();
}
