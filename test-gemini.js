// Test script to verify Gemini API key and endpoint
async function testGeminiAPI() {
  const apiKey = "AIzaSyAMR6ebGqfgrPOsgREvd3Hwun2JwHEYyIE";
  const model = "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;
  
  try {
    console.log("Testing Gemini API with URL:", url);
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: "Say hello world"
          }]
        }]
      })
    });
    
    console.log("Response status:", response.status);
    console.log("Response status text:", response.statusText);
    
    if (response.ok) {
      const data = await response.json();
      console.log("Success! Response:", JSON.stringify(data, null, 2));
    } else {
      const errorText = await response.text();
      console.log("Error response:", errorText);
    }
  } catch (error) {
    console.error("Request failed:", error.message);
  }
}

testGeminiAPI();