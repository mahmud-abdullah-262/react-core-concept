export default function ToDo ({task, isDone, time=0}) {
 let listItem ;
 if(isDone){
  listItem = <li>Done Task: {task}, Time: {time}</li>
 } else{
  listItem = <li>Not Done Task: {task}</li>
 }

 return listItem;
}