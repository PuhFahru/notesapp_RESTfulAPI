import anime from 'animejs';
import {
  addNote,
  archiveNote,
  deleteNote,
  getArchivedNotes,
  getNotes,
  restoreNote,
} from './data.js';
import './components.js';
import './styles.css';

const loadingIndicator = document.querySelector('loading-indicator');

function showLoading() {
  loadingIndicator?.show();
}

function hideLoading() {
  loadingIndicator?.hide();
}

function showFeedback({
  title,
  text,
  icon = 'success',
  confirmButtonColor = '#ff2a6d',
}) {
  return Swal.fire({
    title,
    text,
    icon,
    background: '#0d0221',
    color: '#f9f0e3',
    confirmButtonColor,
    confirmButtonText: 'OK',
    customClass: {
      popup: 'neon-border',
      title: 'font-orbitron',
      htmlContainer: 'font-mono-tech',
    },
  });
}

function showError(message) {
  return showFeedback({
    title: 'Error',
    text: message,
    icon: 'error',
    confirmButtonColor: '#d300c5',
  });
}

async function withLoading(task) {
  showLoading();
  try {
    return await task();
  } finally {
    hideLoading();
  }
}

async function fetchNotes() {
  try {
    return await withLoading(async () => {
      const [activeNotes, archivedNotesData] = await Promise.all([
        getNotes(),
        getArchivedNotes(),
      ]);
      return { activeNotes, archivedNotesData };
    });
  } catch (error) {
    await showError('Failed to fetch notes. Please check your connection.');
    return { activeNotes: [], archivedNotesData: [] };
  }
}

function createEmptyState(message) {
  const emptyState = document.createElement('p');
  emptyState.className = 'empty-message';
  emptyState.textContent = message;
  return emptyState;
}

function createNoteElement(note, archived) {
  const noteItem = document.createElement('note-item');
  noteItem.className = 'note-item';
  noteItem.setAttribute('note-id', note.id);
  noteItem.setAttribute('note-title', note.title);
  noteItem.setAttribute('note-body', note.body);
  noteItem.setAttribute('note-date', note.createdAt);
  noteItem.setAttribute('note-archived', String(archived));
  return noteItem;
}

function animateNotes(container) {
  const noteItems = container.querySelectorAll('.note-item');
  if (!noteItems.length) {
    return;
  }

  anime({
    targets: noteItems,
    opacity: [0, 1],
    translateY: [20, 0],
    scale: [0.96, 1],
    delay: anime.stagger(90),
    easing: 'easeOutExpo',
    duration: 550,
  });
}

function renderNotes(notes) {
  const notesGrid = document.getElementById('notes-grid');
  notesGrid.innerHTML = '';

  if (!notes.length) {
    notesGrid.appendChild(
      createEmptyState('NO ACTIVE NOTES // ADD YOUR FIRST THOUGHT')
    );
    return;
  }

  const fragment = document.createDocumentFragment();
  notes.forEach((note) => {
    fragment.appendChild(createNoteElement(note, false));
  });
  notesGrid.appendChild(fragment);
  animateNotes(notesGrid);
}

function renderArchivedNotes(notes) {
  const archivedGrid = document.getElementById('archived-grid');
  const archivedSection = document.getElementById('archived-section');
  archivedGrid.innerHTML = '';

  if (!notes.length) {
    archivedSection.style.display = 'none';
    return;
  }

  archivedSection.style.display = 'block';
  const fragment = document.createDocumentFragment();
  notes.forEach((note) => {
    fragment.appendChild(createNoteElement(note, true));
  });
  archivedGrid.appendChild(fragment);
  animateNotes(archivedGrid);
}

async function refreshNotes() {
  const { activeNotes, archivedNotesData } = await fetchNotes();
  renderNotes(activeNotes);
  renderArchivedNotes(archivedNotesData);
}

document.addEventListener('note-added', async (event) => {
  const { title, body } = event.detail;

  try {
    await withLoading(() => addNote({ title, body }));
    await refreshNotes();
    await showFeedback({
      title: 'Note Added',
      text: 'Your note has been saved successfully.',
      confirmButtonColor: '#ff2a6d',
    });
  } catch (error) {
    await showError('Failed to add note. Please try again.');
  }
});

document.addEventListener('note-archived', async (event) => {
  const { id, archived } = event.detail;

  try {
    await withLoading(() => (archived ? archiveNote(id) : restoreNote(id)));
    await refreshNotes();
    await showFeedback({
      title: archived ? 'Note Archived' : 'Note Restored',
      text: archived
        ? 'Note has been moved to archive.'
        : 'Note has been restored to active notes.',
      confirmButtonColor: '#7700ff',
    });
  } catch (error) {
    await showError('Failed to update note. Please try again.');
  }
});

document.addEventListener('note-deleted', async (event) => {
  const result = await Swal.fire({
    title: 'Delete Note?',
    text: 'This action cannot be undone.',
    icon: 'warning',
    background: '#0d0221',
    color: '#f9f0e3',
    showCancelButton: true,
    confirmButtonColor: '#d300c5',
    cancelButtonColor: '#7700ff',
    confirmButtonText: 'Delete',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'neon-border',
      title: 'font-orbitron',
      htmlContainer: 'font-mono-tech',
    },
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    await withLoading(() => deleteNote(event.detail.id));
    await refreshNotes();
    await showFeedback({
      title: 'Deleted',
      text: 'Note has been deleted.',
      confirmButtonColor: '#7700ff',
    });
  } catch (error) {
    await showError('Failed to delete note. Please try again.');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  refreshNotes();
});
