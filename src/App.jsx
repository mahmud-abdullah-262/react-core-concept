
import './App.css';
import ToDo from './todo'
import Food from './food';
import Fruit from './fruits';

function App() {
 const fruits = [
  {id: 1, name: 'mango', price: 60},
  {id: 2, name: 'jackfruit', price: 40},
  {id: 3, name: 'litchi', price: 250},
  {id: 4, name: 'strawberry', price: 600}
 ];
  return (
    <>
      
      <h1>React Core Concept</h1>
      <p>Available Fruits: {fruits.length}</p>
      {
        fruits.map(fruit => <Fruit key={fruit.id} fruit={fruit}></Fruit> )
      }
    </>
  )
}
function Developer (props){
  
  return(
     <div>
      <h1>developer : {props.Name}</h1>
      <p>technology : {props.teck}</p>
     </div>
  )
}

function MyName ({name, age}){
  
  return(
    <p style={{
      color : 'black',
      padding: '10px',
      borderRadius: '10px',
      border: '1px solid salmon'
    }}>My Name is {name}, my age is: {age}</p>
  )
}

function Sports (){
  const sportsStyle = {
    color : "red",
    fontSize : '20px',
    border : '1px solid blue',
    padding : '20px'
  }
  return(
    <div style={sportsStyle}>
      <h1>Cricket</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore, molestias.</p>
    </div>
  )
}

function Name (){
  const myName = 'mahmud';
  return(
    <div className='name'>
      <h1>My Name is {myName}</h1>
    </div>
  )
}
export default App
