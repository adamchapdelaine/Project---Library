const myLibrary = [];


class Book {
    constructor(author, title, pages, isRead) {
        this.id = crypto.randomUUID(); // default value
        this.author = author;
        this.title = title;
        this.pages = pages;
        this.isRead = isRead;
    }

    toggleRead() {
        this.isRead = !this.isRead;
        
        display(myLibrary);
    }
}


function addBookToLibrary() {
    let author = document.getElementById('author').value;
    let title = document.getElementById('title').value;
    let pages = document.getElementById('pages').value;
    const myBook = new Book(author, title, pages);
    myLibrary.push(myBook);
    console.log(myLibrary);
    display(myLibrary);
} 

function removeBook(id) {
    const index = myLibrary.findIndex(thisBook => thisBook.id === id);

    myLibrary.splice(index, 1)
    
    display(myLibrary);
}

function display() {
    const titleRow = document.getElementById('title-row');
    const authorRow = document.getElementById('author-row');
    const pagesRow = document.getElementById('pages-row');
    const isReadRow = document.getElementById('isRead-row');
    const actionRow = document.getElementById('action-row');
    const toggleRow = document.getElementById('toggle-row');
    const delBtn = document.querySelector("#delBtn");
    const readBtn = document.querySelector("#delBtn");
    titleRow.innerHTML = "";
    authorRow.innerHTML = "";
    pagesRow.innerHTML = "";
    isReadRow.innerHTML = "";
    actionRow.innerHTML = "";
    toggleRow.innerHTML = "";
    

    for (let i = 0; i < myLibrary.length; i++) {
        newCell = titleRow.insertCell();
        newCell.textContent = `${myLibrary[i].title}`;

        
        newCell = authorRow.insertCell();
        newCell.textContent = `${myLibrary[i].author}`;
        

        newCell = pagesRow.insertCell();
        newCell.textContent = `${myLibrary[i].pages}`;

        
        newCell = isReadRow.insertCell();
        newCell.textContent = `${myLibrary[i].isRead ? "Read" : "Unread"}`;

        newCell = actionRow.insertCell();


        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        let readBtn = document.createElement("button");
        readBtn.innerText = "Read?";

        delBtn.id = myLibrary[i].id;

        delBtn.addEventListener('click', function() {
            removeBook(this.id);
        });

        readBtn.id = myLibrary[i].id;

        readBtn.addEventListener('click', function() {
            const thisBook = myLibrary.findIndex(thisBook => thisBook.id === readBtn.id);
                myLibrary[thisBook].toggleRead();
        })


        actionRow.appendChild(delBtn);
        toggleRow.appendChild(readBtn);
    }
   

}





