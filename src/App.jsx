import { useState } from "react";

function App(){
  const [requirement, setRequirement] = useState("");
  const[analysis, setAnalysis] = useState("");
  return (
    <div>
      <h1>AI REQUIREMENTS ASSISTANT</h1>
      <h4>Turn a requirement into clear project details</h4>
      <h2>Enter Your Requirement</h2>
      <textarea
        id="requirement"
        rows={5}
        cols={50}
        placeholder="Enter your requirement"
        value={requirement}
        onChange={(e) => setRequirement(e.target.value)}
      />
      <div>
        <button id="analyzeButton"
        value={analysis}
        onClick={() => {setAnalysis("You Entered:" +requirement)}}
        >
          Analyze Requirement
        </button>
      </div>
      <p>{analysis}</p>
      <h2>Your Requirement</h2>
      <p>{requirement}</p>
    </div>
  );
}

export default App;