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
  const card = document.createElement("div");
  const close = document.createElement("button");

  close.setAttribute("class", "close entry");
  close.setAttribute("onclick", "removeEntry(event)");
  close.textContent = "x";
  card.appendChild(close);

  let currentBook = Object.values(myLibrary.at(-1));
  card.setAttribute("data-id", myLibrary.at(-1).id);

  currentBook.forEach((i) => {
    let content = document.createElement("span");
    content.textContent = i;

    card.appendChild(content);
  });
  wrapper.appendChild(card);
}

const dialog = document.querySelector("dialog");

function openForm() {
  dialog.showModal();
}

function closeForm() {
  dialog.close();
}

const bookForm = document.querySelector("form");

bookForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const newBook = new FormData(bookForm);

  closeForm();
  addBookToLibrary(
    newBook.get("title"),
    newBook.get("author"),
    newBook.get("pages")
  );
  listBooks();
});

function removeEntry(e) {
  const id = e.target.parentNode.getAttribute("data-id");
  const wrapper = document.querySelector(".wrapper");

  for (let child of wrapper.children) {
    if (child.dataset.id === id) {
      wrapper.removeChild(child);
    }
  }

  myLibrary.forEach((i) => {
    if (i.id === id) {
      myLibrary.splice(myLibrary.indexOf(i), 1);
    }
  });
}
