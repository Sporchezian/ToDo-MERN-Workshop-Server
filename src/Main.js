function Main () {
    return ( <>
    <div className="App">
<h1>My ToDo App</h1>
<input type="text" placeholder="Enter a task"
style={{
  padding: "10px",
  width: "300px",
  borderRadius: "5px",
  border: "1px solid #ccc"
}}

/>
<button
style={{
padding: "10px 15px",
borderRadius: "5px",
border:"none",
backgroundColor:"green",
color:"white",
cursor:"pointer",
fontWeight:"bold",
fontSize:"15px",
marginLeft:"10px"
}}>Add task</button>
    </div>
    </> );
}

export default Main ;