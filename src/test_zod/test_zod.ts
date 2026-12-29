import { createUserSchema } from "../modules/user/user.validation";

const result = createUserSchema.safeParse({
  name: " Rahim ",
  age: 25,
  email: "RAHIM@GMAIL.COM",
  role: "admin",
});

console.log(result);
