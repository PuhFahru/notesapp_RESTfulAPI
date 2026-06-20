const API_BASE_URL = 'https://notes-api.dicoding.dev/v2';

export async function getNotes() {
  const response = await fetch(`${API_BASE_URL}/notes`);
  if (!response.ok) {
    throw new Error('Failed to fetch notes');
  }
  const responseBody = await response.json();
  return responseBody.data;
}

export async function getArchivedNotes() {
  const response = await fetch(`${API_BASE_URL}/notes/archived`);
  if (!response.ok) {
    throw new Error('Failed to fetch archived notes');
  }
  const responseBody = await response.json();
  return responseBody.data;
}

export async function addNote(note) {
  const response = await fetch(`${API_BASE_URL}/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: note.title,
      body: note.body,
    }),
  });
  if (!response.ok) {
    throw new Error('Failed to add note');
  }
  const responseBody = await response.json();
  return responseBody.data;
}

export async function archiveNote(id) {
  const response = await fetch(`${API_BASE_URL}/notes/${id}/archive`, {
    method: 'POST',
  });
  if (!response.ok) {
    throw new Error('Failed to archive note');
  }
  const responseBody = await response.json();
  return responseBody.data;
}

export async function restoreNote(id) {
  const response = await fetch(`${API_BASE_URL}/notes/${id}/unarchive`, {
    method: 'POST',
  });
  if (!response.ok) {
    throw new Error('Failed to restore note');
  }
  const responseBody = await response.json();
  return responseBody.data;
}

export async function deleteNote(id) {
  const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete note');
  }
  const responseBody = await response.json();
  return responseBody.data;
}

export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
