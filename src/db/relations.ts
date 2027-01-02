import { defineRelations } from "drizzle-orm";
import { profilesTable } from "@/db/schema/profiles";
import { tagsTable } from "@/db/schema/tags";
import { todosTable } from "@/db/schema/todos";
import { todoTagsTable } from "@/db/schema/todoTags";
import { usersTable } from "@/db/schema/users";

export const reations = defineRelations(
  {
    users: usersTable,
    profile: profilesTable,
    todos: todosTable,
    tags: tagsTable,
    todoTags: todoTagsTable,
  },
  (r) => ({
    users: {
      //   profile: r.one.profiles({
      profile: r.one.profile({
        from: r.users.id,
        // to: r.profiles.userId,
        to: r.profile.userId,
      }),
      todos: r.many.todos(),
    },
    profiles: {
      user: r.one.users({
        // from: r.profiles.userId,
        from: r.profile.userId,
        to: r.users.id,
        optional: false,
      }),
    },
    todos: {
      user: r.one.users({
        from: r.todos.userId,
        to: r.users.id,
        optional: false,
      }),
    },
  }),
);
