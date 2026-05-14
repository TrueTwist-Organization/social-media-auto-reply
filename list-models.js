const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
  try {
    const genAI = new GoogleGenerativeAI("AIzaSyDHbxjVoUFhOtkxOyKDGjh1Gv0eIKBk1Ac");
    // Wait, the SDK doesn't expose ListModels directly in an easy way, but we can try to fetch it via REST
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyDHbxjVoUFhOtkxOyKDGjh1Gv0eIKBk1Ac");
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}

listModels();
