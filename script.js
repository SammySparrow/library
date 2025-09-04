const myLibrary = [];

function Book(title, author) {
  this.id;
  this.title = title;
  this.author = author;
  this.info = function () {
    return title + ", " + author;
  };
}

function addBookToLibrary(title, author) {
  let newBook = new Book(title, author);
  newBook.id = crypto.randomUUID();

  myLibrary.push(newBook);
}

addBookToLibrary("test", "test");
console.log(myLibrary);
