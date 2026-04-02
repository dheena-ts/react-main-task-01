import { useState } from "react";
import './index.css'


export default function FruitList(){
    const [fruits, setFruits] = useState(["Apple", "Banana", "Orange"])

    const addFruit = () =>{
        const newFruit = prompt("Enter a fruit");
        if(newFruit) setFruits([...fruits,newFruit])
        
        }
        return(
            <div className="fruitsDiv">
                <h3>Fruits List</h3>
                <ul>
                    {fruits.map((item,index) => {
                        return <li key={index}>{item}</li>
                    })}
                </ul>
                <button onClick={addFruit}>Add Fruits</button>
            </div>
        )
}