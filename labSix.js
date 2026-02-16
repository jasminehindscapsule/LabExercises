const book = {
  title: "Great Adventures of Ruby the Cat",
  description: "The fun and exciting adventures of a cat named Ruby.",
  author: "Jasmine Hinds",
  numberOfPages: 1088,
};

console.log(book.title);
console.log(book.description);
console.log(book.author);
console.log(book.numberOfPages);

console.log(book);

book.description =
  "1088 pages of fun and exciting adventures of a cat named Ruby.";
console.log(book.description);

//user.location = "Pacific Ocean";

const bookArray = [
  {
    title: "Great Adventures of Ruby the Cat",
    description: "The fun and exciting adventures of a cat named Ruby.",
    author: "Jasmine Hinds",
    numberOfPages: 1088,
  },
  {
    title: "Jazz and the Cat",
    description: "Jazz has a cat who likes to fight her.",
    author: "Jasmine Hinds",
    numberOfPages: 1340,
  },
  {
    title: "A Fuzzy Cat and Mitch",
    description: "Mitch has a cat who is very fuzzy and loves to cuddle.",
    author: "Jasmine Hinds",
    numberOfPages: 1056,
  },
  {
    title: "Kylie is a Cat",
    description: "Kylie is a cat who loves to play with yarn and chase mice.",
    author: "Jasmine Hinds",
    numberOfPages: 978,
  },
  {
    title: "We Love Cats",
    description: "A book about how much we love cats and all the fun things they do.",
    author: "Jasmine Hinds",
    numberOfPages: 490,
  },
];

console.log(bookArray);