import db from "@/db/db";
import React from "react";

const UsersPage = async () => {
  const users = await db.user.findMany();
  return (
    <div>
      <h1>UsersPage</h1>
      <p>{users.length}</p>
      <ul>
        {users.map((user) => (
          <li key={user.id}>email: {user.email}</li>
        ))}
      </ul>
    </div>
  );
};

export default UsersPage;
