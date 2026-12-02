
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

const voiceBtn = document.getElementById("voiceBtn");
const stopVoiceBtn = document.getElementById("stopVoiceBtn");
const voiceBtnText = document.getElementById("voiceBtnText");
const voiceStatus = document.getElementById("voiceStatus");
const taskDescription = document.getElementById("taskDescription");

let recognition = null;
let isListening = false;
let baseDescription = "";

if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
        isListening = true;

        voiceBtn.classList.add("recording");
        stopVoiceBtn.classList.remove("hidden");
        voiceBtnText.textContent = "Listening...";
        voiceStatus.textContent = "Listening to your voice...";
        voiceStatus.className = "voice-status recording";
    };

    recognition.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";

        for (let i = 0; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;

            if (event.results[i].isFinal) {
                finalTranscript += transcript + " ";
            } else {
                interimTranscript += transcript;
            }
        }

        const speechText = [
            finalTranscript.trim(),
            interimTranscript.trim()
        ].filter(Boolean).join(" ");

        taskDescription.value = [
            baseDescription,
            speechText
        ].filter(Boolean).join(" ");
    };

    recognition.onerror = (event) => {
        voiceStatus.textContent =
            `Voice recognition error: ${event.error}`;

        voiceStatus.className = "voice-status error";
    };

    recognition.onend = () => {
        isListening = false;

        voiceBtn.classList.remove("recording");
        stopVoiceBtn.classList.add("hidden");
        voiceBtnText.textContent = "Speak";

        if (!voiceStatus.classList.contains("error")) {
            voiceStatus.textContent =
                "Transcription completed. You can edit the text.";

            voiceStatus.className = "voice-status";
        }
    };

    voiceBtn.addEventListener("click", () => {
        if (isListening) return;

        baseDescription = taskDescription.value.trim();

        try {
            recognition.start();
        } catch (error) {
            voiceStatus.textContent =
                "Voice recognition is already starting. Please wait.";

            voiceStatus.className = "voice-status error";
        }
    });

    stopVoiceBtn.addEventListener("click", () => {
        if (recognition && isListening) {
            recognition.stop();
        }
    });

} else {
    voiceBtn.disabled = true;

    voiceStatus.textContent =
        "Speech recognition is not supported in this browser.";

    voiceStatus.className = "voice-status error";
}
