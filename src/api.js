
  
  const runCode = async (code, id,input) => {

    console.log("this is input",input)
    try {
      // 1. Encode code to Base64
      const encodedCode = btoa(code); 
      const encodedInput= btoa(input)

      // 2. Fetch
      const response = await fetch('https://ce.judge0.com/submissions?base64_encoded=true&wait=true', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source_code: encodedCode,
          language_id: id,
          stdin: encodedInput
        }),
      });

      const result = await response.json();

      // 3. Decode safely
      // We check if stdout exists first
     
     if (result.stdout) {
    return "Output: " + decodeURIComponent(escape(atob(result.stdout)));
  } 

  else if (result.stderr || result.compile_output) {
  const errorRaw = result.stderr || result.compile_output;
  const errorMsg = decodeURIComponent(escape(atob(errorRaw)));
 return "Compiler/Syntax Error:\n" + errorMsg;
}

  else {
    return "Status: " + result.status.description;
  }

    } catch (error) {
      console.error("Execution failed:", error);
      return "Error connecting to compiler.";
    }
  }; 

  export default runCode;