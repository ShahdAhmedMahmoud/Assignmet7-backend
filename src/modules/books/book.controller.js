import { Router } from "express";
import * as PS from "./book.service.js";

const bookRouter = Router();

bookRouter.post("/index", PS.createBooksIndex);
bookRouter.post("/", PS.createBook);

bookRouter.post("/batch", PS.createMultipleBooks);
bookRouter.patch("/Future", PS.updateBookYear);
bookRouter.get("/title", PS.findBookByTitle);
bookRouter.get("/year", PS.findBooksByYearRange);
bookRouter.get("/genre", PS.findBooksByGenre);
bookRouter.get("/skip-limit", PS.getBooksWithSkipLimit);
bookRouter.get("/year-integer", PS.findBooksByYearInteger);
bookRouter.get("/exclude-genres", PS.findBooksExcludingGenres);
bookRouter.get("/before-year", PS.deleteBooksBeforeYear);
bookRouter.get("/agrregate1", PS.aggregateBooksAfterYear);
bookRouter.get("/agrregate2", PS.aggregateBooksAfterYearFields);
bookRouter.get("/agrregate3", PS.aggregateBooksUnwindGenres);
bookRouter.get("/aggregate4", PS.aggregateBooksAndLogs);

export default bookRouter;
