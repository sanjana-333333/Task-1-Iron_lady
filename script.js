function sendMessage() {
    let input = document.getElementById("userInput");
    let chatbox = document.getElementById("chatbox");

    let userText = input.value;

    // Show user message
    chatbox.innerHTML += "<p><b>You:</b> " + userText + "</p>";

    // Default reply
    let reply = "Hello! I'm here to help you understand Iron Lady programs, eligibility, enrollment, and outcomes.";

    // Simple AI logic
    if(userText.toLowerCase().includes("hi") || userText.toLowerCase().includes("hello")){
        reply="Hello! Welcome to Iron Lady. How can I assist you with our programs today?" 
    }
    else if (userText.toLowerCase().includes("program") ||
    userText.toLowerCase().includes("course") ||
    userText.toLowerCase().includes("courses") ||
    userText.toLowerCase().includes("offer") ||
    userText.toLowerCase().includes("offering")) {
        reply = "Iron Lady offers leadership development programs focused on empowering women with confidence, communication, and career growth skills.";
    } 
    else if (userText.toLowerCase().includes("eligibility") || userText.toLowerCase().includes("eligible") || userText.toLowerCase().includes("Who are eligible")){
        reply = "Iron Lady programs are designed for women professionals at different career stages who want to grow into leadership roles.";
    } 
    else if (userText.toLowerCase().includes("enroll") ||
    userText.toLowerCase().includes("enrollment") ||
    userText.toLowerCase().includes("join") ||
    userText.toLowerCase().includes("register") ||
    userText.toLowerCase().includes("apply")) {
        reply = "You can enroll by visiting the Iron Lady website, selecting a suitable program, and completing the registration online.";
    } 
    else if (userText.toLowerCase().includes("outcome") ||
    userText.toLowerCase().includes("benefit") ||
    userText.toLowerCase().includes("result") ||
    userText.toLowerCase().includes("what will i gain") ||
    userText.toLowerCase().includes("career growth")) {
        reply = "Participants gain leadership confidence, mentorship support, and practical tools to advance their careers.";
    }

    else {
        reply="I can help you understand Iron Lady programs, eligibility, enrollment, and outcomes. Please ask a related question.";
    }

    // Show assistant reply
    chatbox.innerHTML += "<p><b>Assistant:</b> " + reply + "</p>";

    input.value = "";
}

