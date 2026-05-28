const myLibrary = [];


class Book {
    constructor(author, title, pages, isRead) {
        this.id = crypto.randomUUID(); // default value
        this.author = author;
        this.title = title;
        this.pages = pages;
        this.isRead = isRead;
    }
}


function addBookToLibrary() {
    let author = document.getElementById('author').value;
    let title = document.getElementById('title').value;
    let pages = document.getElementById('pages').value;
    let isRead = document.getElementById('isRead').value;
    const myBook = new Book(author, title, pages, isRead);
    myLibrary.push(myBook);
    console.log(myLibrary);
    display(myLibrary);
} 

function display() {
    const titleRow = document.getElementById('title-row');
    const authorRow = document.getElementById('author-row');
    const pagesRow = document.getElementById('pages-row');
    const isReadRow = document.getElementById('isRead-row');
    titleRow.innerHTML = "";
    authorRow.innerHTML = "";
    pagesRow.innerHTML = "";
    isReadRow.innerHTML = "";

    for (let i = 0; i < myLibrary.length; i++) {
        newCell = titleRow.insertCell();
        newCell.textContent = `${myLibrary[i].title}`;

        
        newCell = authorRow.insertCell();
        newCell.textContent = `${myLibrary[i].author}`;
        

        newCell = pagesRow.insertCell();
        newCell.textContent = `${myLibrary[i].pages}`;

        
        newCell = isReadRow.insertCell();
        newCell.textContent = `${myLibrary[i].isRead}`;
    }
}





