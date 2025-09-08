const addBtn = document.getElementById("addBtn");
const noteInput = document.getElementById("noteInput");
const notesList = document.getElementById("notesList");

// Load notes from local storage
window.onload = () => {
  const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
  savedNotes.forEach(note => addNoteToDOM(note));
};

addBtn.addEventListener("click", () => {
  const noteText = noteInput.value.trim();
  if (noteText !== "") {
    addNoteToDOM(noteText);
    saveNote(noteText);
    noteInput.value = "";
  }
});

function addNoteToDOM(noteText) {
  const noteDiv = document.createElement("div");
  noteDiv.className = "note";
  noteDiv.innerText = noteText;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "×";
  deleteBtn.className = "deleteBtn";
  deleteBtn.onclick = () => {
    noteDiv.remove();
    deleteNote(noteText);
  };

  noteDiv.appendChild(deleteBtn);
  notesList.appendChild(noteDiv);
}

function saveNote(noteText) {
  const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
  savedNotes.push(noteText);
  localStorage.setItem("notes", JSON.stringify(savedNotes));
}

function deleteNote(noteText) {
  let savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
  savedNotes = savedNotes.filter(note => note !== noteText);
  localStorage.setItem("notes", JSON.stringify(savedNotes));
}
