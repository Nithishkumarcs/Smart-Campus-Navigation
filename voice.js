/*
  Smart Campus Navigation
  voice.js

  Handles:
  - Microphone button
  - Voice recognition
  - Speech to text
  - Indian English recognition
  - Automatic search suggestions

  Existing search.js / app.js logic is NOT changed.
*/

document.addEventListener("DOMContentLoaded", function () {

  /* ─────────────────────────────────────────────
     GET EXISTING ELEMENTS
  ───────────────────────────────────────────── */

  const voiceSearchBtn =
    document.getElementById("voiceSearchBtn");

  const searchInput =
    document.getElementById("searchInput");


  if (!voiceSearchBtn || !searchInput) {

    console.log(
      "Voice search elements not found."
    );

    return;
  }


  /* ─────────────────────────────────────────────
     CHECK BROWSER SUPPORT
  ───────────────────────────────────────────── */

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


  /*
    IMPORTANT:
    Mic icon will NOT be hidden even if
    speech recognition is unsupported.
  */

  if (!SpeechRecognition) {

    voiceSearchBtn.addEventListener(
      "click",
      function () {

        alert(
          "Voice search is not supported in this browser. Please open this website in Google Chrome."
        );

      }
    );

    return;
  }


  /* ─────────────────────────────────────────────
     CREATE SPEECH RECOGNITION
  ───────────────────────────────────────────── */

  const recognition =
    new SpeechRecognition();


  recognition.lang = "en-IN";

  recognition.continuous = false;

  recognition.interimResults = false;

  recognition.maxAlternatives = 1;


  /* ─────────────────────────────────────────────
     LISTENING STATE
  ───────────────────────────────────────────── */

  let isListening = false;


  /* ─────────────────────────────────────────────
     MICROPHONE BUTTON CLICK
  ───────────────────────────────────────────── */

  voiceSearchBtn.addEventListener(
    "click",
    function () {

      if (isListening) {

        recognition.stop();

        return;
      }


      try {

        recognition.start();

      } catch (error) {

        console.log(
          "Speech recognition start error:",
          error
        );

      }

    }
  );


  /* ─────────────────────────────────────────────
     MICROPHONE STARTED
  ───────────────────────────────────────────── */

  recognition.onstart =
    function () {

      isListening = true;


      voiceSearchBtn.classList.add(
        "listening"
      );


      voiceSearchBtn.setAttribute(
        "aria-label",
        "Listening"
      );


      voiceSearchBtn.setAttribute(
        "title",
        "Listening..."
      );

    };


  /* ─────────────────────────────────────────────
     VOICE RESULT
  ───────────────────────────────────────────── */

  recognition.onresult =
    function (event) {

      const transcript =
        event.results[0][0].transcript.trim();


      if (!transcript) {
        return;
      }


      console.log(
        "Voice Search:",
        transcript
      );


      /*
        Put spoken text into
        existing search box.
      */

      searchInput.value =
        transcript;


      /*
        Trigger existing search system.

        This makes voice search work
        exactly like keyboard typing.
      */

      const inputEvent =
        new Event(
          "input",
          {
            bubbles: true
          }
        );


      searchInput.dispatchEvent(
        inputEvent
      );


      searchInput.focus();

    };


  /* ─────────────────────────────────────────────
     MICROPHONE STOPPED
  ───────────────────────────────────────────── */

  recognition.onend =
    function () {

      isListening = false;


      voiceSearchBtn.classList.remove(
        "listening"
      );


      /*
        IMPORTANT:
        SVG icon is NOT replaced.
      */

      voiceSearchBtn.setAttribute(
        "aria-label",
        "Search using voice"
      );


      voiceSearchBtn.setAttribute(
        "title",
        "Voice Search"
      );

    };


  /* ─────────────────────────────────────────────
     MICROPHONE ERROR
  ───────────────────────────────────────────── */

  recognition.onerror =
    function (event) {

      console.log(
        "Voice search error:",
        event.error
      );


      isListening = false;


      voiceSearchBtn.classList.remove(
        "listening"
      );


      /*
        IMPORTANT:
        Do NOT use:
        voiceSearchBtn.textContent = "🎤";

        Because that removes the SVG icon.
      */


      voiceSearchBtn.setAttribute(
        "aria-label",
        "Search using voice"
      );


      voiceSearchBtn.setAttribute(
        "title",
        "Voice Search"
      );


      /* Permission denied */

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {

        alert(
          "Microphone permission is blocked. Please allow microphone permission for this website and try again."
        );

        return;
      }


      /* No speech */

      if (event.error === "no-speech") {

        alert(
          "No speech was detected. Please tap the microphone and speak again."
        );

        return;
      }


      /* Microphone unavailable */

      if (event.error === "audio-capture") {

        alert(
          "Microphone is not available. Please check your microphone permission."
        );

        return;
      }

    };

});