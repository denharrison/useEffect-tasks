import { useEffect, useState, useRef } from "react";

const Timer = () => {
  const [value, setValue] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isActive) {

      intervalRef.current = setInterval(() => {
        setValue((prev) => prev + 1);
      }, 1000);
    } else {

      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive]); 

  const startTimer = () => {
    setIsActive(true);
  };

  const stopTimer = () => {
    setIsActive(false);
    setValue(0); 
  };

  return (
    <>
      <h3>Таймер</h3>  
      <p>Время: {value}</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </>
  );
};

export default Timer;
