

import { useState, useEffect, useRef } from "react";
function App(){



const [otp, setOtp] = useState("");
const [timeLeft, setTimeLeft] = useState(0);
const [isDisabled, setIsDisabled] = useState(false);
const [hasGenerated, setHasGenerated] = useState(false);




const timer = useRef(null);

const generateOtp = ()=>{
  const newOtp = Math.floor(Math.random() * 900000)+100000;

  setOtp(newOtp);
  setTimeLeft(5);
  setIsDisabled(true);
  setHasGenerated(true);
};

useEffect(() => {
  if(timeLeft > 0){
    timer.current =setInterval(() => {
      setTimeLeft(previousTime => previousTime - 1); }, 1000);

    } else {
      clearInterval(timer.current);

      if(otp !== ""){
        setOtp("");
        setIsDisabled(false);
      }
    }
  return () => clearInterval(timer.current);

  }, [timeLeft, otp]);



  return (
    <div className ="container">
      <h1 id ="otp-title">OTP Generator</h1>


      <h2 id="otp-display">{otp?otp: "Click 'Generate OTP' to get a code"}</h2>

      <p id="otp-timer" aria-live="polite">
    {!hasGenerated
    ? ""
    : timeLeft > 0
    ? `Expires in: ${timeLeft} seconds`
    : "OTP expired. Click the button to generate a new OTP."}
</p>
      <button
      id="generate-otp-button"
      onClick={generateOtp}
      disabled={isDisabled}
    >
      Generate OTP
    </button>
    </div>
    
    
  );
}

export default App;