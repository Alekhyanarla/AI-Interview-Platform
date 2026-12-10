import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function Interview() {
  const questions = [
    "Tell me about yourself and your experience with Java.",
    "Explain the four pillars of Object-Oriented Programming.",
    "What is the difference between JDK, JRE, and JVM?",
    "What is Spring Boot and why is it used?",
    "Explain how a REST API works."
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");

  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [seconds, setSeconds] = useState(0);

  const recognitionRef = useRef(null);
  const autoStartTimerRef = useRef(null);

  const question = questions[currentQuestion];

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  /*
   ==========================================
   SPEAK QUESTION
   ==========================================
  */

  const speakQuestion = (startListeningAfter = true) => {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }

    // Stop previous speech
    window.speechSynthesis.cancel();

    // Stop microphone if it is running
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.log(error);
      }
    }

    setIsListening(false);
    setIsSpeaking(true);

    const speech = new SpeechSynthesisUtterance(question);

    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    // Try to use an English voice
    const voices = window.speechSynthesis.getVoices();

    const preferredVoice = voices.find(
      (voice) =>
        voice.lang === "en-US" ||
        voice.lang === "en-IN" ||
        voice.lang.startsWith("en")
    );

    if (preferredVoice) {
      speech.voice = preferredVoice;
    }

    speech.onstart = () => {
      setIsSpeaking(true);
    };

    speech.onend = () => {
      setIsSpeaking(false);

      /*
        After AI finishes asking the question,
        automatically start listening.
      */
      if (startListeningAfter) {
        autoStartTimerRef.current = setTimeout(() => {
          startListening();
        }, 700);
      }
    };

    speech.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(speech);
  };


  /*
   ==========================================
   START LISTENING
   ==========================================
  */

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in this browser. Please use Google Chrome."
      );
      return;
    }

    // Stop any current recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.log(error);
      }
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
      setSubmitted(false);
      setInterimTranscript("");
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const text = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalText += text;
        } else {
          interimText += text;
        }
      }

      // Add final speech to answer
      if (finalText.trim()) {
        setAnswer((previous) => {
          const separator = previous.trim() ? " " : "";
          return previous + separator + finalText.trim();
        });
      }

      // Show currently spoken words immediately
      setInterimTranscript(interimText);
    };

    recognition.onerror = (event) => {
      console.log("Speech recognition error:", event.error);

      if (
        event.error === "not-allowed" ||
        event.error === "permission-denied"
      ) {
        alert(
          "Microphone permission was denied. Please allow microphone access in your browser."
        );
      }

      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript("");
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (error) {
      console.log("Recognition start error:", error);
    }
  };


  /*
   ==========================================
   STOP LISTENING
   ==========================================
  */

  const stopListening = () => {
    if (autoStartTimerRef.current) {
      clearTimeout(autoStartTimerRef.current);
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.log(error);
      }
    }

    setIsListening(false);
    setInterimTranscript("");
  };


  /*
   ==========================================
   AUTOMATICALLY SPEAK QUESTION
   ==========================================
  */

  useEffect(() => {
    const timer = setTimeout(() => {
      speakQuestion(true);
    }, 700);

    return () => {
      clearTimeout(timer);

      if (autoStartTimerRef.current) {
        clearTimeout(autoStartTimerRef.current);
      }

      window.speechSynthesis.cancel();

      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (error) {
          console.log(error);
        }
      }
    };
  }, [currentQuestion]);


  /*
   ==========================================
   TIMER
   ==========================================
  */

  useEffect(() => {
    let timer;

    if (isListening) {
      timer = setInterval(() => {
        setSeconds((previous) => previous + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isListening]);


  /*
   ==========================================
   SUBMIT ANSWER
   ==========================================
  */

  const handleSubmit = () => {
    const finalAnswer = answer.trim();

    if (!finalAnswer) {
      alert("Please speak or type an answer first.");
      return;
    }

    stopListening();

    setSubmitted(true);

    /*
      Later we will send the answer to Spring Boot
      and then to the AI service for evaluation.
    */

    console.log("Submitted answer:", finalAnswer);
  };


  /*
   ==========================================
   NEXT QUESTION
   ==========================================
  */

  const nextQuestion = () => {
    stopListening();

    window.speechSynthesis.cancel();

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);

      setAnswer("");
      setInterimTranscript("");
      setSubmitted(false);
      setSeconds(0);
    } else {
      alert("Interview completed!");
    }
  };


  /*
   ==========================================
   FORMAT TIMER
   ==========================================
  */

  const formatTime = () => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };


  /*
   ==========================================
   DISPLAY ANSWER
   ==========================================
  */

  const displayedAnswer =
    answer + (interimTranscript ? ` ${interimTranscript}` : "");


  /*
   ==========================================
   UI
   ==========================================
  */

  return (
    <div className="ai-interview-page">

      {/* ================= HEADER ================= */}

      <header className="interview-topbar">

        <div className="brand">
          <div className="brand-icon">🤖</div>

          <span>AI Interview</span>
        </div>

        <Link
          to="/dashboard"
          className="exit-button"
        >
          → &nbsp; Exit Interview
        </Link>

      </header>


      {/* ================= MAIN ================= */}

      <main className="interview-layout">

        {/* ================= LEFT ================= */}

        <section className="interview-main">

          {/* PROGRESS */}

          <div className="progress-card">

            <div className="progress-header">

              <strong>
                Question {currentQuestion + 1} of{" "}
                {questions.length}
              </strong>

              <span>
                {Math.round(progress)}%
              </span>

            </div>

            <div className="progress-track">

              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`
                }}
              />

            </div>

          </div>


          {/* AI QUESTION */}

          <div className="ai-question-card">

            <div className="question-heading">

              <div className="robot-avatar">
                🤖
              </div>

              <div style={{ width: "100%" }}>

                <div className="ai-title">
                  AI Interviewer
                </div>

                <div className="question-bubble">
                  {question}
                </div>

              </div>

            </div>


            {/* SPEAKING */}

            <div className="speaking-area">

              <div className="wave">

                {Array.from({
                  length: 12
                }).map((_, index) => (
                  <span key={index} />
                ))}

              </div>

              <button
                className="speaker-button"
                onClick={() =>
                  speakQuestion(false)
                }
                title="Speak question again"
              >
                🔊
              </button>

              <span>
                {isSpeaking
                  ? "AI is speaking..."
                  : "Click 🔊 to hear the question"}
              </span>

            </div>

          </div>


          {/* ANSWER */}

          <div className="answer-section">

            <div className="answer-heading">

              <div className="mic-icon">
                🎤
              </div>

              <div>

                <h2>Your Answer</h2>

                <p>
                  Speak your answer or type it below.
                  Your speech will be converted to text.
                </p>

              </div>

            </div>


            {/* MICROPHONE */}

            <div className="voice-box">

              <button
                className={`big-mic ${
                  isListening
                    ? "recording"
                    : ""
                }`}
                onClick={
                  isListening
                    ? stopListening
                    : startListening
                }
              >
                🎤
              </button>


              <h3>

                {isListening
                  ? "Listening..."
                  : isSpeaking
                  ? "AI is asking the question..."
                  : "Click to Speak"}

              </h3>


              {/* ANSWER WAVE */}

              <div className="wave answer-wave">

                {Array.from({
                  length: 12
                }).map((_, index) => (
                  <span key={index} />
                ))}

              </div>


              {/* RECORDING */}

              {isListening && (
                <>
                  <div className="recording-badge">

                    <span className="recording-dot" />

                    Recording...

                  </div>

                  <div className="timer">
                    {formatTime()}
                  </div>
                </>
              )}

            </div>


            {/* TRANSCRIPT */}

            <div className="transcript-box">

              <div className="transcript-title">
                📄 &nbsp; Live Transcript
              </div>

              <textarea
                value={displayedAnswer}
                onChange={(event) => {
                  setAnswer(event.target.value);
                  setInterimTranscript("");
                }}
                placeholder="Your spoken answer will appear here... You can also type your answer directly."
                rows="5"
              />

            </div>


            {/* BUTTONS */}

            <div className="answer-actions">

              <button
                className="stop-review-button"
                onClick={stopListening}
              >
                ■ &nbsp; Stop & Review
              </button>


              {!submitted ? (

                <button
                  className="submit-answer-button"
                  onClick={handleSubmit}
                >
                  Submit Answer &nbsp; →
                </button>

              ) : (

                <button
                  className="submit-answer-button"
                  onClick={nextQuestion}
                >
                  Next Question &nbsp; →
                </button>

              )}

            </div>

          </div>

        </section>


        {/* ================= RIGHT SIDEBAR ================= */}

        <aside className="interview-sidebar">


          {/* INTERVIEW DETAILS */}

          <div className="side-card">

            <h2>
              ⚙️ &nbsp; Interview Details
            </h2>

            <div className="detail-row">

              <span>Type</span>

              <strong className="purple-tag">
                Mixed
              </strong>

            </div>

            <div className="detail-row">

              <span>Difficulty</span>

              <strong className="blue-tag">
                Medium
              </strong>

            </div>

            <div className="detail-row">

              <span>Mode</span>

              <strong className="green-tag">
                Voice
              </strong>

            </div>

          </div>


          {/* CURRENT QUESTION */}

          <div className="side-card">

            <h2>
              💬 &nbsp; Current Question
            </h2>

            <p className="current-question">
              {question}
            </p>

          </div>


          {/* VOICE STATUS */}

          <div className="side-card">

            <h2>
              🎤 &nbsp; Voice Status
            </h2>

            <div className="status-list">

              {/* AI */}

              <div
                className={`status-item ${
                  isSpeaking
                    ? "active"
                    : ""
                }`}
              >

                <span className="status-circle">
                  {isSpeaking ? "✓" : "○"}
                </span>

                <div>

                  <strong>
                    AI Speaking Question
                  </strong>

                  <small>
                    {isSpeaking
                      ? "AI is speaking..."
                      : "Question ready"}
                  </small>

                </div>

              </div>


              {/* USER */}

              <div
                className={`status-item ${
                  isListening
                    ? "active"
                    : ""
                }`}
              >

                <span className="status-circle">
                  {isListening ? "✓" : "○"}
                </span>

                <div>

                  <strong>
                    User Speaking
                  </strong>

                  <small>
                    {isListening
                      ? "Listening..."
                      : "Waiting for your response..."}
                  </small>

                </div>

              </div>


              {/* SPEECH TO TEXT */}

              <div
                className={`status-item ${
                  answer
                    ? "active"
                    : ""
                }`}
              >

                <span className="status-circle">
                  {answer ? "✓" : "○"}
                </span>

                <div>

                  <strong>
                    Speech to Text
                  </strong>

                  <small>
                    {answer
                      ? "Transcript available"
                      : "Will appear while speaking"}
                  </small>

                </div>

              </div>


              {/* SUBMIT */}

              <div
                className={`status-item ${
                  submitted
                    ? "active"
                    : ""
                }`}
              >

                <span className="status-circle">
                  {submitted ? "✓" : "○"}
                </span>

                <div>

                  <strong>
                    Submit Answer
                  </strong>

                  <small>
                    {submitted
                      ? "Answer submitted"
                      : "After transcription..."}
                  </small>

                </div>

              </div>


              {/* NEXT */}

              <div className="status-item">

                <span className="status-circle">
                  ○
                </span>

                <div>

                  <strong>
                    Next Question
                  </strong>

                  <small>
                    After submission...
                  </small>

                </div>

              </div>

            </div>

          </div>


          {/* TIPS */}

          <div className="side-card tips-card">

            <h2>
              💡 &nbsp; Tips
            </h2>

            <ul>

              <li>
                Speak clearly and at a normal pace.
              </li>

              <li>
                You can take a moment to think.
              </li>

              <li>
                Try to be as detailed as possible.
              </li>

              <li>
                The AI will ask follow-up questions.
              </li>

            </ul>

          </div>

        </aside>

      </main>

    </div>
  );
}

export default Interview;