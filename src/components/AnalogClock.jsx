import { useState, useEffect } from "react";

function AnalogClock({ city, timezone }) {

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const interval = setInterval(() => {

      const currentTime = new Date(
        new Date().toLocaleString("en-US", {
          timeZone: timezone,
        })
      );

      setTime(currentTime);

    }, 1000);

    return () => clearInterval(interval);

  }, [timezone]);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6;
  const hourDeg = hours * 30 + minutes * 0.5;

  // Day
  const day = time.toLocaleDateString("en-US", {
    weekday: "long",
  });

  // Digital Time
  const digitalTime = time.toLocaleTimeString();

  return (
    <>
    < className="clock-container">

      <h1>{city}</h1>

      <h2>{day}</h2>

      <h3>{digitalTime}</h3>

      <div className="Clock-Degree">

        <div
          className="Hour"
          style={{ transform: `rotate(${hourDeg}deg)` }}
        ></div>

        <div
          className="Minute"
          style={{ transform: `rotate(${minuteDeg}deg)` }}
        ></div>

        <div
          className="Seconds"
          style={{ transform: `rotate(${secondDeg}deg)` }}
        ></div>

        <div className="centerDot"></div>

      
      
    <div className="moon"></div>
    <div className="nmu12">12</div>
    <div className="nmu12">1</div>
    <div className="nmu12">2</div>
    <div className="nmu12">3</div>
    <div className="nmu12">4</div>
    <div className="nmu12">5</div>
    <div className="nmu12">6</div>
    <div className="nmu12">7</div>
    <div className="nmu12">8</div>
    <div className="nmu12">9</div>
    <div className="nmu12">10</div>
    <div className="nmu12">11</div>
    </div>
   
    </>
  );
}

export default AnalogClock;