class Dashboard {
  constructor() {
    this.noteInput = document.getElementById('noteInput');
    this.noteList = document.getElementById('noteList');
    this.addBtn = document.getElementById('addBtn');
    this.timeEl = document.getElementById('time');
    this.notes = JSON.parse(localStorage.getItem('notes')) || [];

    this.addBtn.addEventListener('click', () => this.addNote());
    this.renderNotes();
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);
  }

  async updateTime() {
    const now = new Date();
    // Diubah dari 'short' ke 'medium' untuk menampilkan detik
    this.timeEl.textContent = now.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'medium' });
  }

  addNote = () => {
    const note = this.noteInput.value.trim();
    if (!note) return alert('Tuliskan sesuatu dulu!');
    this.notes.push(note);
    this.saveNotes();
    this.noteInput.value = '';
    this.renderNotes();
  };

  deleteNote = (index) => {
    this.notes.splice(index, 1);
    this.saveNotes();
    this.renderNotes();
  };

  saveNotes = () => localStorage.setItem('notes', JSON.stringify(this.notes));

  renderNotes = () => {
    this.noteList.innerHTML = this.notes
      .map((n, i) => `
        <li>${n} 
          <button onclick="dashboard.deleteNote(${i})">✕</button>
        </li>
      `)
      .join('');
  };
}

const dashboard = new Dashboard();