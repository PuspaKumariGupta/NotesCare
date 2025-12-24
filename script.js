document.addEventListener('DOMContentLoaded', function() {
    const createBtn = document.querySelector('.create');
    const container = document.querySelector('.container');
    const notes = JSON.parse(localStorage.getItem('notes')) || [];

    // Load existing notes on page load
    loadNotes();

    // Add new note
    createBtn.addEventListener('click', function() {
        const noteDiv = document.createElement('div');
        noteDiv.className = 'note';
        noteDiv.style.display = 'block';
        
        noteDiv.innerHTML = `
            <button class="remove">❌</button>
            <p contenteditable="true" class="input-box" placeholder="Write your note here..."></p>
        `;
        
        container.appendChild(noteDiv);
        saveNotes();
    });

    // Handle remove button clicks
    container.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove')) {
            e.target.parentElement.remove();
            saveNotes();
        }
    });

    // Save notes to localStorage
    function saveNotes() {
        const noteElements = container.querySelectorAll('.note');
        const notesData = [];
        
        noteElements.forEach(note => {
            const content = note.querySelector('.input-box').textContent.trim();
            if (content) {
                notesData.push(content);
            }
        });
        
        localStorage.setItem('notes', JSON.stringify(notesData));
    }

    // Load notes from localStorage
    function loadNotes() {
        notes.forEach(noteContent => {
            const noteDiv = document.createElement('div');
            noteDiv.className = 'note';
            noteDiv.style.display = 'block';
            
            noteDiv.innerHTML = `
                <button class="remove">❌</button>
                <p contenteditable="true" class="input-box">${noteContent}</p>
            `;
            
            container.appendChild(noteDiv);
        });
    }

    // Auto-save on input change
    container.addEventListener('input', function() {
        saveNotes();
    });

    // Save before page unload
    window.addEventListener('beforeunload', saveNotes);
});
