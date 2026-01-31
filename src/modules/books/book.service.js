
import bookModel from "../../DB/models/book.model.js";

//4. Create an index on the books collection for the title field. (0.5 Grade)
// • URL: POST /collection/books/index
export const createBooksIndex = async (req, res, next) => {
  const result = await bookModel.createIndex({ title: 1 });
  res.status(201).json({ message: "Books index created", result });
};


//5. Insert one document into the books collection.
export const createBook = async (req, res, next) => {
  const book = await bookModel.insertOne(req.body);
  res.status(201).json({ message: "Book created successfully", book });
};

//6. Insert multiple documents into the books collection with at least three records.
export const createMultipleBooks = async (req, res, next) => {
  const books = await bookModel.insertMany(req.body);
  res.status(201).json({ message: "Books created successfully", books });
};

//8. Update the book with title “Future” change the year to be 2022.
export const updateBookYear = async (req, res, next) => {
  const result = await bookModel.updateMany(
    { title: "future" },
    { $set: { year: 2022 } },
  );
  res.status(200).json({ message: "Book year updated successfully", result });
};

//9. Find a Book with title “Brave New World”.
export const findBookByTitle = async (req, res, next) => {
  const book = await bookModel.findOne({ title: "brave new world" });
  res.status(200).json({ message: "Book found", book });
};

//10. Find all books published between 1990 and 2010. (0.5 Grade)
// • URL: GET /books/year => /books/year?from=1990&to=2010
export const findBooksByYearRange = async (req, res, next) => {
  const fromYear = parseInt(req.query.from);
  const toYear = parseInt(req.query.to);
    const books = await bookModel
    .find({ year: { $gte: fromYear, $lte: toYear } })
    .toArray();
  res.status(200).json({ message: "Books found", books });
};

//11. Find books where the genre includes "Science Fiction".(0.5 Grade)
// • URL: /books/genre?genre=Science Fiction
export const findBooksByGenre = async (req, res, next) => {
  const genre = req.query.genre;
  const books = await bookModel 
    .find({ genres: genre })
    .toArray();
  res.status(200).json({ message: "Books found", books });
};

//12. Skip the first two books, limit the results to the next three, sorted by year in descending
// order. (0.5 Grade)
// • URL: GET /books/skip-limit
export const getBooksWithSkipLimit = async (req, res, next) => {
    const books = await bookModel
    .find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();
  res.status(200).json({ message: "Books found", books });
};

//13. Find books where the year field stored as an integer. (0.5 Grade)
// • URL: GET /books/year-integer
export const findBooksByYearInteger = async (req, res, next) => {
    const books = await bookModel
    .find({ year: { $type: "int" } })
    .toArray();
  res.status(200).json({ message: "Books found", books });
};

//14. Find all books where the genres field does not include any of the genres "Horror" or
// "Science Fiction". (0.5 Grade)
// • URL: GET /books/exclude-genres
export const findBooksExcludingGenres = async (req, res, next) => {
    const books = await bookModel
    .find({ genres: { $nin: ["Horror", "Science Fiction"] } })
    .toArray();
  res.status(200).json({ message: "Books found", books });
};

//15. Delete all books published before 2000. (0.5 Grade)
// • DELETE: GET /books/before-year?year=2000
export const deleteBooksBeforeYear = async (req, res, next) => {
  const year = parseInt(req.query.year);
    const result = await bookModel.deleteMany({ year: { $lt: year } });
  res.status(200).json({ message: "Books deleted", result });
};

//16. Using aggregation Functions, Filter books published after 2000 and sort them by year
// descending. (0.5 Grade)
// • URL: GET /books/aggregate1
export const aggregateBooksAfterYear = async (req, res, next) => {
    const books = await bookModel
    .aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $sort: { year: -1 } },
    ])
    .toArray();
  res.status(200).json({ message: "Books found", books });
};  

//17. Using aggregation functions, Find all books published after the year 2000. For each
// matching book, show only the title, author, and year fields. (0.5 Grade)
// • URL: GET /books/aggregate2
export const aggregateBooksAfterYearFields = async (req, res, next) => {
    const books = await bookModel
    .aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } },
    ])
    .toArray();
  res.status(200).json({ message: "Books found", books });
};

//18. Using aggregation functions,break an array of genres into separate documents. (0.5 Grade)
// • URL: GET /books/aggregate3
export const aggregateBooksUnwindGenres = async (req, res, next) => {
    const books = await bookModel
    .aggregate([
        { $unwind: "$genres" },
    ])
    .toArray();
  res.status(200).json({ message: "Books found", books });
}   

//19. Using aggregation functions, Join the books collection with the logs collection. (1 Grade)
// • URL: GET /books/aggregate4

export const aggregateBooksAndLogs = async (req, res, next) => {
  const books = await bookModel
    .aggregate([    
        {
        $lookup: {
            from: "logs",
            localField: "_id",  
            foreignField: "book_id",
            as: "bookLogs",
          },    
        },
    ])
    .toArray();
  res.status(200).json({ message: "Books and Logs aggregated", books });
};
