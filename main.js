const myLibrary = [];


class Book {
    constructor(author, title, pages, isRead) {
        this.id = crypto.randomUUID; // default value
        this.author = author;
        this.title = title;
        this.pages = pages;
        this.isRead = isRead;
    }
}


function addBookToLibrary() {
    let author = document.getElementById('title').value;
    const myBook = new Book(author, title, pages, isRead);
    myLibrary.push(myBook);
    console.log(myLibrary);
} 

function display() {
    for (let i = 0; myLibrary.length; i++) {
        
    }
}





