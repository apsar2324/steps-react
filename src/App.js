import { useState } from "react";
export default function App() {
  const msg = ["Learn React", "Apply for job", "Invest for your growth"];

  const [step, setStep] = useState(1);
  const [isOpen, setisOpen] = useState(true);

  function next() {
    if (step < 3) setStep(step + 1);
  }

  function previous() {
    if (step > 1) setStep(step - 1);
  }

  return (
    <div className="btn">
      <button className="close" onClick={() => setisOpen(!isOpen)}>
        &times;
      </button>

      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={`${step === 1 ? "active" : ""}`}>1</div>
            <div className={`${step === 2 ? "active" : ""}`}>2</div>
            <div className={`${step === 3 ? "active" : ""}`}>3</div>
          </div>
          <p className="message">
            Step {step}: {msg[step - 1]}
          </p>
          <div className="btn">
            <button onClick={previous}>Previous</button>
            <button onClick={next}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
