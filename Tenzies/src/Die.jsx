
export default function Die(props){
    return (
        <button 
            className="die" 
            style={{
    backgroundColor: props.isHeld ? "#59e390" : ""
}}
            onClick={()=>props.hold(props.id)}
        >{props.num}</button>
    )
}