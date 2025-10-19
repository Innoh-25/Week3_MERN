const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
if (!import.meta.env.VITE_API_URL) {
    // Help debugging in the browser console
    // eslint-disable-next-line no-console
    console.warn('VITE_API_URL not set — falling back to', API);
}

export async function fetchStudents() {
    const res = await fetch(`${API}/students`);
    if (!res.ok) {
        throw new Error('Failed to fetch students');
    }
    return res.json();
}

export async function createStudent(data) {
    const res = await fetch(`${API}/students`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });
}

export async function updateStudent(id, data) {
    const res = await fetch(`${API}/students/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });
}

export async function deleteStudent(id) {
    await fetch(`${API}/students/${id}`, {
        method: 'DELETE',
    });
}

