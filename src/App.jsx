import {useState,useEffect} from "react"
import './App.css'

function App()
{
    const [time,setTime] = useState(new Date());
 
    
  useEffect(() => {
    const interval = setInterval(()=>
    {
        setTime(new Date());
    },1000);
     return () => clearInterval(interval)

     },[]);

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours();

    const secondsDeg = seconds * 6;
    const minuteDeg = minutes * 6;
    const hoursDeg = hours * 30 + minutes * 0.5;


    return(
        <>
        
    <h1>Current Time</h1>
            <h2>{time.toLocaleTimeString()}</h2>

        <div className="container" style={{textAlign:"center",marginTop:"20px"}}>

        <div className="Hours" style={{transform:`translateX(-50%) rotate(${hoursDeg}deg)`}}>
        </div>

        <div className="Minutes" style={{transform:`translateX(-50%) rotate(${minuteDeg}deg)`}}>
        </div>

        <div className="Seconds" style={{transform:`translateX(-50%) rotate(${secondsDeg}deg)`}}>
        </div>

        <div className="dot"></div>          
        

        <div className="num num12">12</div>
        <div className="num num1">1</div>
        <div className="num num2">2</div>
        <div className="num num3">3</div>
        <div className="num num4">4</div>
        <div className="num num5">5</div>
        <div className="num num6">6</div>
        <div className="num num7">7</div>
        <div className="num num8">8</div>
        <div className="num num9">9</div>
        <div className="num num10">10</div>
        <div className="num num11">11</div>
        </div>
        </>
    )
}

     
export default App ;