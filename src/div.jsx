import './App.css'

export default function Div ({fruit}){
  console.log(fruit)
  return(
    <div className='name'>
    <h1>{fruit.name}</h1>
    <p>{fruit.price}</p>
    </div>
    
  
  )
}