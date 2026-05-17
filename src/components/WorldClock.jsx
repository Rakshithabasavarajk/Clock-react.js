import {useState,useEffect} from "react";//importing Hooks

function WorldClock ({city,timezone})
    {
        const [time,setTime] = useState("");//stores current time 

        
        useEffect(() =>
        {
            //When setInterval starts a times Js creates a unique ID =>“Which timer should I stop?”
            const interval = setInterval(() =>{
                const currentTime = new Date().toLocaleTimeString(
                    "en-US",
                {
                    timeZone : timezone,//“Convert current time into Indian 
                    // timezone and show it in US format.”
                }
            );
            setTime(currentTime);

        },1000);
        return () => clearInterval(interval);//It will clearInterval
    },[timezone]);
    //“Run this effect again only if timezone changes.”
    //  timezone = "Asia/Kolkata" Now Imagine timezone = "Europe/London" reacr Notice TimeZone Changed

        return (
            <div className="clock-card">
                <h1>{city}</h1>
                <h2>{time}</h2>{/* time     = water bottle
                                setTime  = hand filling water*/}
            </div>
        );
    }

export default WorldClock;