// Check database connction

// import { db } from "./db/index";

// const main = async () => {
//   try {
//     const result = await db.execute<{ now: Date }>("select now()");
//     console.log("Database Connected Successfully!");
//     console.log(result.rows);
//   } catch (error) {
//     console.error("Database Connected Failed:", error);
//     process.exitCode = 1;
//   } finally {
//     await db.$client.end();
//   }
// };

// main();

// Insert database

// import { eq } from "drizzle-orm";
// import { db } from "./db/index";
// import { usersTable } from "./db/schema/users";

// const main = async () => {
//   const result = await db.insert(usersTable).values({
//     name: "Rahim Mia",
//     age: 30,
//     email: "rahimmia@gmail.com",
//   });
//   console.log(result);

//   await db.$client.end();
// };

// main();

// Show database  by creating

// import { eq } from "drizzle-orm";
// import { db } from "./db/index";
// import { usersTable } from "./db/schema/users";

// const main = async () => {
//   const [created] = await db
//     .insert(usersTable)
//     .values({
//       name: "Karim Mia",
//       age: 32,
//       email: "karimmia@gmail.com",
//     })
//     .returning();
//   console.log("Created:", created);

//   await db.$client.end();
// };

// main();

// Show database  by creating (anothe one)

// import { eq } from "drizzle-orm";
// import { db } from "./db/index";
// import { usersTable } from "./db/schema/users";

// const main = async () => {
//   const [created] = await db
//     .insert(usersTable)
//     .values({
//       name: "John",
//       age: 32,
//       email: "john@gmail.com",
//     })
//     .returning();
//   console.log("Created:", created);

//   await db.$client.end();
// };

// main();

// Get all of specific database

// import { eq } from "drizzle-orm";
// import { db } from "./db/index";
// import { usersTable } from "./db/schema/users";

// const main = async () => {
//   const users = await db.select().from(usersTable);
//   console.log("All:", users);

//   const [john] = await db
//     .select()
//     .from(usersTable)
//     .where(eq(usersTable.email, "john@gmail.com"));
//   console.log("John:", john);

//   if (!john) {
//     console.log("Not found");
//   } else {
//     console.log(john.name);
//   }

//   await db.$client.end();
// };

// main();

// Update & Delete database

// import { eq } from "drizzle-orm";
// import { db } from "./db/index";
// import { usersTable } from "./db/schema/users";

// const main = async () => {
//   const [updated] = await db
//     .update(usersTable)
//     .set({ age: 33 })
//     .where(eq(usersTable.email, "john@gmail.com"))
//     .returning();
//   console.log("Updated:", updated);

//   await db.delete(usersTable).where(eq(usersTable.email, "karimmia@gmail.com"));

//   await db.$client.end();
// };

// main();
