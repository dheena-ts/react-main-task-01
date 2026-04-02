import './index.css'
import React,{useState} from "react";

export default function Post({title}){
    const [likes, setLikes]=useState(0);

    const handleLike=()=>{
        setLikes((prev)=>prev+1)
    }

    return(
        <div className="card">
            <h2>{title}</h2>
            <p>Likes: {likes}</p>
            <button onClick={handleLike}>Like❤️</button>
        </div>
    )
}