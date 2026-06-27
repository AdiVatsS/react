import React, { useState } from "react";

const ControlledForms2 = () => {
  const [signupUser, setSignupUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    let {name, value} = e.target;
    setSignupUser({...signupUser, [name]:value});
    
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(signupUser);
    
  }

  return (
    <div>
      <h1>ControlledForms2</h1>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Enter Username.."
          value={signupUser.username}
          onChange={handleChange}
        />
        <br />
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter Email.."
          value={signupUser.email}
          onChange={handleChange}
        />
        <br />
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter Password.."
          value={signupUser.password}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ControlledForms2;
