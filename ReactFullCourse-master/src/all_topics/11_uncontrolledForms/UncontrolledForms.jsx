import {useRef} from "react";


const UncontrolledForms = () => {

    let emailRef = useRef("") //{current : undefined}
    let passwordRef = useRef("");

    const handleSubmit = (e) => {
        e.preventDefault();
        let user = {
            email : emailRef.current.value,
            password : passwordRef.current.value,
        }
        console.log(user);
     
        
        
    }
  return (
    <div>
      <h2>Uncontrolled Forms</h2>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter Email.." ref={emailRef}/>
        <br />
        <input type="password" placeholder="Enter Password.." ref={passwordRef} />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default UncontrolledForms;
