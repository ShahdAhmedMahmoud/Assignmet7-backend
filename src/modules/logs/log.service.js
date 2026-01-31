import logModel from "../../DB/models/logs.model.js";
//3. Create a capped collection named “logs” with a size limit of 1MB. (0.5 Grade)
// • URL: POST /collection/logs/capped
// export const createCappedLogsCollection = async (req, res, next) => {

//       const result = await logModel.createCollection("logs", {
//     capped: true,
//     size: 1048576,
//     max: 1000,
//   });
//   res.status(201).json({ message: "Capped logs collection created", result });
// };

//7. Insert a new log into the logs collection. (0.5 Grade)
// • URL: POST /logs
export const createLog = async (req, res, next) => {
  const log = await logModel.insertOne(req.body);
  res.status(201).json({ message: "Log created successfully", log });
};
//19. Using aggregation functions, Join the books collection with the logs collection. (1 Grade)
// • URL: GET /books/aggregate4
// export const aggregateBooksAndLogs = async (req, res, next) => {
//   const result = await logModel.aggregate([
//     {
//     $lookup: {
//         from: "books",
//         localField: "bookId",
//         foreignField: "_id",
//         as: "bookLogs",
//       },
//     },
//   ]).toArray();
//   res.status(200).json({ message: "Books and Logs aggregated", result });
// };
