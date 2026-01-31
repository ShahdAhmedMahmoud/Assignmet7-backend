import authorModel from "../../DB/models/authors.model.js";

//2. Create an implicit collection by inserting data directly into a new collection named
// “authors”. (0.5 Grade)
// • URL: POST /collection/authors
export const createAuthorsCollection = async (req, res, next) => {
  const authors = await authorModel.insertOne(req.body);
  res.status(201).json({ message: "Authors collection created", authors });
};