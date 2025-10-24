import { getFolderByIdIncludingFiles, getFolders } from "#db/queries/folders";
import { createFile } from "#db/queries/files";
import express from "express";
const foldersRouter = express.Router();
export default foldersRouter;

foldersRouter.route("/").get(async (req, res) => {
  const folders = await getFolders();
  res.send(folders);
});

foldersRouter.param("id", async (req, res, next, id) => {
  if (!/^\d+$/.test(id))
    return res.status(400).send("ID must be a positive integer");
  const folder = await getFolderByIdIncludingFiles(id);
  if (!folder) return res.status(404).send(" Folder doesn't exist");
  req.folder = folder;
  next();
});

foldersRouter.route("/:id").get((req, res) => {
  res.send(req.folder);
});

foldersRouter.route("/:id/files").post(async (req, res) => {
  if (!req.body) return res.status(400).send("Request must have body");
  const folder_id = req.params.id;
  const { name, size } = req.body;
  if (!name || !size || !folder_id)
    return res.status(400).send("Request body must have: name, size");
  const file = await createFile({ name, size, folder_id });
  res.status(201).send(file);
});
