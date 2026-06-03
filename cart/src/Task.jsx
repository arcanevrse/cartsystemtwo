import { useState } from "react";

export default function Task (){
    const [list, AddToList] = useState([{id: 1, text: 'Practice array methods', isCompleted: false}])
   
    const complete = (id)=> {
        AddToList(
        list.map((item)=> {
            if(item.id === id){
                return{...item, isCompleted: !item.isCompleted}
            }
            return item
        }))
    }
//     return (
//         <div> 
            
//             {list.map((item)=> (
//                 <div key={item.id}>
//                     <p>{item.text}</p>
//                     <p className=""{item.isCompleted ? "line-through text-gray-400"}></p>
//                     <div><button onClick={()=> complete(item.id)}></button></div>
//                 </div>
//             ))}
//         </div>
//     )
// 