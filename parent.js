console.log("parent.js loaded");


// Listen for messages from iframe
window.addEventListener("message", function (event) {
if (event.origin !== "https://child-site.netlify.app/") return;
console.log("Message from iframe:", event.data);
document.getElementById("statusMsg").textContent = "Received: " + event.data;
});


function sendToIframe() {
const iframe = document.getElementById("wtf");
iframe.contentWindow.postMessage("Hello from parent!", "https://child-site.netlify.app/");
console.log("Message sent to iframe!");
}


document.getElementById("sendToIframeBtn").addEventListener("click", sendToIframe);


// Set cookie
function setAccessToken(token) {
const expires = new Date(Date.now() + 7 * 86400000).toUTCString();
document.cookie = `access_token_parent=${token}; expires=${expires}; path=/; Secure; SameSite=Strict`;
}


setAccessToken("parent");