import User from "./User.jsx"
function App(){
  const userData={
    name:"sujith",
    age:24,
    mobno:"8428623432",
    email:"sujith@gmail.com",
  };
  return(
    <>
<h1>welcome home</h1>
    <User {...userData}
    //name={userData.name}
    //age={userData.age}
    //phone={userData.mobno}
    //emailid={userData.email}
     
    />
    </>
      
  );
}

export default App;