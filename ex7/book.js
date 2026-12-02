const allBooks = [
    {
        title: "The Hobbit",
        author: "J. R. R. Tolkien",
        image: "https://covers.openlibrary.org/b/isbn/9780547928227-M.jpg",
        alreadyRead: true
    },
    {
        title: "1984",
        author: "George Orwell",
        image: "https://covers.openlibrary.org/b/isbn/9780451524935-M.jpg",
        alreadyRead: false
    }
];

const booksSection = document.querySelector(".listBooks");

for (const book of allBooks) {
    const bookDiv = document.createElement("div");

    const details = document.createElement("p");
    details.textContent = `${book.title} written by ${book.author}.`;

    const image = document.createElement("img");
    image.src = book.image;
    image.alt = `Cover of ${book.title}`;
    image.style.width = "100px";

    if (book.alreadyRead) {
        details.style.color = "red";
    }

    bookDiv.appendChild(details);
    bookDiv.appendChild(image);
    booksSection.appendChild(bookDiv);
}
