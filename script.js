const myLibrary = [];

function Book(title, author) {
  this.id;
  this.title = title;
  this.author = author;
}

function addBookToLibrary(title, author) {
  let newBook = new Book(title, author);
  newBook.id = crypto.randomUUID();

  myLibrary.push(newBook);
}

addBookToLibrary("test", "test");
console.log(myLibrary);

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
listBooks();
