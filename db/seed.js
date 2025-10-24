import db from "#db/client";
import { faker } from "@faker-js/faker";
import { createFile } from "#db/queries/files";
import { createFolder } from "#db/queries/folders";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const folderIds = [];

  for (let i = 0; i < 3; i++) {
    const folder = {
      name: faker.word.noun(),
    };
    const newFolder = await createFolder(folder);
    folderIds.push(newFolder.id);
  }
  for (let i = 0; i < 40; i++) {
    const randomFolderId = faker.helpers.arrayElement(folderIds);
    const file = {
      name: faker.system.fileName(),
      size: faker.number.int({ min: 5, max: 400 }),
      folder_id: randomFolderId,
    };
    await createFile(file);
  }
}
