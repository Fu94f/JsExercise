/*ASSIGNMENT:

Instructions
Create a small app to track books you’ve read or want to read. 
Use prompt and alert to simulate the menu.

You will:

· Use objects to represent books 

· Store multiple books in an array

· Write functions to add, list and update books

Requirements:

1. A library array to store all book objects

2. Each book should have:

· Title

· Author

· isRead

3. Implement these functions:

· addBook() – asks for details and adds a new book object to the library

· listBooks() – display a list of all books (console.log works fine here)

· markAsRead(title) – finds a book by title and sets isRead to true */




//Array 


let library =[

    {   
        title:"Fellstones", 
        author:"Ramsey Campbell",
        isRead: true,
    },

    {   
        title:"Orlanda", 
        author:"Jacqueline Harpman",
        isRead: true,
    },

    {   
        title:"Is a River Alive?", 
        author:"Robert MacFarlane",
        isRead: true,
    },

    {   
        title:"Pagans", 
        author:"James Alistair Henry",
        isRead: true,
    },

    
    {   
        title:"Toward Eternity", 
        author:"Anton Hur",
        isRead: true,
    },

];

// Functions 

// to redact user input 

function firstLetterUpperCase(text) {
    return text.toLowerCase()   // to lower case the text
                .split(" ")    // split text in an array of words
                .map(word => word.charAt(0) //  go through the array and change each word , taking the letter at index 0 
                .toUpperCase() + word.slice(1)) // make each first letter upper case and add the rest of word (rest of string starting at 1)
                .join(" "); // join all the separate words and make in one element
};


function addBook() {
    let addTitle = prompt("Enter title").trim();
    let addAuthor = prompt("Enter author's name").trim();
    let addReadBook = prompt("Have you read this book?").trim().toLocaleLowerCase();

    library.push({
        title: firstLetterUpperCase(addTitle), 
        author: firstLetterUpperCase(addAuthor),
        isRead: addReadBook === "yes"
    });
    
};


function listBooks(){
  console.log("FUNCTION CALLED");

  console.log("Your Library:");

    library.forEach(book => {
        console.log(`Title: ${book.title}`);
        console.log(`Author: ${book.author}`);
        console.log(`Read: ${book.isRead ? "Read" : "Not Read"}`);
    });

};    

function markAsRead(title){

     title = title.trim().toLowerCase();

    const book = library.find(book => book.title.toLowerCase() === title);

    if(book){
        book.isRead = true;

        const newTitle = firstLetterUpperCase(book.title);

        alert(`${newTitle} is marked as Read`);
    } else {
        alert(`${firstLetterUpperCase(title)} was not found in your library`);
    }


};

function listBooks(){
  console.log("FUNCTION CALLED");

  console.log("Your Library:");

    library.forEach(book => {
        console.log(`Title: ${book.title}`);
        console.log(`Author: ${book.author}`);
        console.log(`Read: ${book.isRead ? "Read" : "Not Read"}`);
    });

};    

// Menu

let running= true;

while(running){
    const choice = prompt(`BookTracker
        1.Add Book
        2.List Books
        3.Mark Book as Read
        4.Exit
        Enter your choice:`
    );

    switch(choice){
        case "1": addBook();
        break;
        case "2": listBooks();
        break;
        case "3": const title = prompt("Enter the title of the book to mark as read:");
        markAsRead(title);
        break;
        case "4": 
        running = false;
        alert("Goodbye!");
        break;
    default:
        alert("invalid choice");
        
    };

};



