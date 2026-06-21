/*import { drizzle } from "drizzle-orm/libsql";

export const db = drizzle({
  connection: {
    url: "file:./local.db",
  },
});

*/


import { drizzle } from "drizzle-orm/libsql";

const dbName = process.env.DB_FILE || "local.db";

export const db = drizzle({
  connection: {
    url: `file:./${dbName}`,
  },
});
