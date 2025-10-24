import { createFile, getFilesIncludingFolder } from "#db/queries/files";
import express from "express";
const filesRouter = express.Router();
export default filesRouter;

filesRouter.route("/").get(async (req, res) => {
  const files = await getFilesIncludingFolder();
  res.send(files);
});
