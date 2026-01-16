import { cookies } from 'next/headers';

export async function serverFetcher<T>(url: string): Promise<T> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;

  const res = await fetch(fullUrl, {
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    cache: 'no-store', // prefetch이므로 캐시하지 않음
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error((errorData as any).error || 'An error occurred while fetching the data.');
    throw error;
  }

  return res.json();
}
