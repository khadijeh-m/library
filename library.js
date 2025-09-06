let library = [
  { title: "JavaScript Basics", author: "John Doe", available: true },
  { title: "Learn Node.js", author: "Jane Smith", available: true },
  { title: "Frontend Guide", author: "Mike Johnson", available: false },
];

let user = {
  name: "Alice",
  borrowedBooks: [],
  borrowBook: function (bookTitle) {
    let book = library.find((book) => book.title === bookTitle);
    if (!book) {
      console.log(`book ${bookTitle} not found in the library.`);
      return;
    }
    if (!book.available) {
      console.log(`sorry ,this book ${bookTitle} is not available.`);
      return;
    }
    book.available = false;
    this.borrowedBooks.push(bookTitle);
    console.log(`user ${this.name} borrowed ${bookTitle}.`);
    this.showBorrowedBooks();
  },
  returnBook: function (bookTitle) {
    let bookIndex = this.borrowedBooks.indexOf(bookTitle);
    if (bookIndex === -1) {
      console.log(`user has not borrowed this ${bookTitle}.`);
      return;
    }
    let book = library.find((book) => book.title === bookTitle);
    if (book) {
      book.available = true;
    }
    this.borrowedBooks.splice(bookIndex, 1);
    console.log(`user ${this.name} returned ${bookTitle}.`);
  },
  showBorrowedBooks: function () {
    for (let i = 0; i < this.showBorrowedBooks.length; i++) {
      console.log(`${this.borrowBook[i]}`);
    }
    console.log(`total borrowed : ${this.borrowBook.length}.`);
    let count = this.borrowBook.length;
    console.log("countdown with while loop:");
    while (count > 0) {
      console.log(`${count} book(s) still borrowed.`);
      count--;
    }
  },
};
function displayAllBooks() {
  console.log("Available books in library:");
  library.forEach((book) => {
    const status = book.available ? "Available" : "Not Available";
    console.log(`-${book.title} (${status})`);
  });
}
