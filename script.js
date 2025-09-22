class Book {
  constructor(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  toggleReadStatus() {
    this.read = this.read === "Already Read" ? "Not Read" : "Already Read";
  }
}

class Library {
  books = [];
}

class UI {}

const myLibrary = [];

function addBookToLibrary(title, author, pages, read) {
  let newBook = new Book(title, author, pages, read);

  myLibrary.push(newBook);
}

function listBooks() {
  const wrapper = document.querySelector(".wrapper");
  const card = document.createElement("div");
  const close = document.createElement("button");
  const toggle = document.createElement("button");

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

  toggle.setAttribute("class", "toggle");
  toggle.setAttribute("onclick", "readStatus(event)");
  toggle.textContent = "Change status";
  card.appendChild(toggle);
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
  let readBook;

  newBook.get("read") == "on"
    ? (readBook = "Already read")
    : (readBook = "Not read");

  closeForm();
  addBookToLibrary(
    newBook.get("title"),
    newBook.get("author"),
    newBook.get("pages"),
    readBook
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

function readStatus(e) {
  const card = e.target.parentNode.querySelector("span:nth-child(6)");
  const id = e.target.parentNode.getAttribute("data-id");

  if (card.textContent == "Already read") {
    card.textContent = "Not read";

    myLibrary.forEach((i) => {
      if (i.id === id) {
        i.toggleReadStatus();
      }
    });
  } else {
    card.textContent = "Already read";

    myLibrary.forEach((i) => {
      if (i.id === id) {
        i.toggleReadStatus();
      }
    });
  }
}
