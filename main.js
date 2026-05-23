const myLibrary = [];

function Book(author, title, pages, isRead) {
    let id = crypto.randomUUID;
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.isRead = isRead;
}

function addBookToLibrary(author, title, pages, isRead) {
    this.Book(author, title, pages, isRead) = new Book;
}

