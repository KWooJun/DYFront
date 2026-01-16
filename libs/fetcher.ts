async function get<T>(url: string): Promise<T> {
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

async function post<T>(url: string, data: any): Promise<T> {
  const token = localStorage.getItem('token');

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error(errorData.error || 'An error occurred while fetching the data.');
    throw error;
  }

  return res.json();
}

async function put<T>(url: string, data: any): Promise<T> {
  const token = localStorage.getItem('token');

  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error(errorData.error || 'An error occurred while fetching the data.');
    throw error;
  }

  return res.json();
}

async function del<T>(url: string): Promise<T> {
  const token = localStorage.getItem('token');

  const res = await fetch(url, {
    method: 'DELETE',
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

export const fetcher = {
  get,
  post,
  put,
  delete: del,
};

// 기본 export도 유지 (SWR 등에서 사용)
export default get;
