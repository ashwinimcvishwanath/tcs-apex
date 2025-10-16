// Script to verify if the Gemini API key is valid
async function verifyApiKey() {
  const apiKey = "AIzaSyAMR6ebGqfgrPOsgREvd3Hwun2JwHEYyIE";
  
  try {
    // Test with a simple models list endpoint
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        }
      }
    );
    
    console.log("API Key Verification Response:");
    console.log("Status:", response.status);
    console.log("Status Text:", response.statusText);
    
    if (response.ok) {
      const data = await response.json();
      console.log("Available Models:");
      if (data.models) {
        data.models.forEach(model => {
          console.log(`- ${model.name}`);
        });
      } else {
        console.log("No models found in response");
        console.log("Full response:", JSON.stringify(data, null, 2));
      }
    } else {
      const errorText = await response.text();
      console.log("Error:", errorText);
    }
  } catch (error) {
    console.error("Request failed:", error.message);
  }
}

verifyApiKey();