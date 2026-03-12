export default function food({item, isHungry}){
  if(isHungry){
    return(
        <li>I will eat {item} </li>
    )
  } else{
    <li>I wont eat {item} </li>
  }
  
}