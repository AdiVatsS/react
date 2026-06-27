import React, { useEffect, useState } from "react";

const FetchAPI = () => {
  const [users, setUsers] = useState([]);

  async function getUsers() {
    let response = await fetch("http://api.github.com/users");
    let data = await response.json();
    console.log(data); //(30) [{…}, {…}, {…}, {…}, {…}, {…}]
    setUsers(data); //storing users data in state
  }
  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      FetchAPI
      {users.map((user) => {
        return (
          <div>
            <img src={user.avatar_url} />
            <h2>{user.login}</h2>
          </div>
        );
      })}
    </div>
  );
};

export default FetchAPI;
