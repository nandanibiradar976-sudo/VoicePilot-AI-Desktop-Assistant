const startBtn = document.getElementById("startBtn");
const statusText = document.getElementById("status");
const output = document.getElementById("output");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    startBtn.addEventListener("click", () => {
        statusText.textContent = "Listening...";
        output.textContent = "Speak now...";
        recognition.start();
    });

    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript;

        output.textContent = command;
        statusText.textContent = "Command received";

        speak("You said " + command);
        handleCommand(command.toLowerCase());
    };

    recognition.onerror = () => {
        statusText.textContent = "Try again";
        output.textContent = "Voice recognition error.";
    };

    recognition.onend = () => {
        startBtn.textContent = "Start Listening";
    };

} else {
    statusText.textContent = "Browser not supported";
}

function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
}

function handleCommand(command) {
    if (command.includes("hello")) {
        speak("Hello! Welcome to Bryan AI.");
    }
    else if (command.includes("time")) {
        const time = new Date().toLocaleTimeString();
        speak("The time is " + time);
    }
    else if (command.includes("date")) {
        const date = new Date().toDateString();
        speak("Today's date is " + date);
    }
    else if (command.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    }
    else if (command.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    }
    else {
        speak("Sorry, I don't understand that command.");
    }
}