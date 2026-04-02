import { useEffect } from "react";

export default function WithLogger(WrappedComponent){
    return function LoggedComponent(props){
        useEffect(()=>{
            console.log(`${WrappedComponent.name} Rendered`);
        })
        return <WrappedComponent{...props}/>
    }
}