const myLibrary = [];

function Book(title, author, pages, read) {
  this.id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
  let newBook = new Book(title, author, pages, read);
  newBook.id = crypto.randomUUID();

  myLibrary.push(newBook);
}

function listBooks() {
  const wrapper = document.querySelector(".wrapper");
  myLibrary.forEach((e) => {
    const card = document.createElement("div");
    let currentBook = Object.values(e);
    currentBook.forEach((i) => {
      let content = document.createElement("span");
      content.textContent = i;
      card.appendChild(content);
    });
    wrapper.appendChild(card);
  });
}

const dialog = document.querySelector("dialog");
function openForm() {
  dialog.showModal();
}
function closeForm() {
  dialog.close();
}

listBooks();
