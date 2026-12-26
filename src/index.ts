import { db } from "./db/index";

const main = async () => {
  try {
    const result = await db.execute<{ now: Date }>("select now()");
    console.log("Database Connected Successfully!");
    console.log(result.rows);
  } catch (error) {
    console.error("Database Connected Failed:", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
