import React from "react";
import Video from './components/video';
import { useRef , useState } from "react";
import "./interview_page.css"
import { NavLink } from "react-router-dom";
import Backtbtn from "./back";
import axios from "axios";


const Interview = () => {

    const ws = useRef(null);
    const recognition = useRef(null);
    const [isReady, setIsReady] = useState(true);
    
    const [responseType, setResponseType] = useState(1); // 1: Expecting Question, 0: Expecting Response


    const textToSpeech = (text) => {
        return new Promise((resolve, reject) => {
            const speech = new SpeechSynthesisUtterance(text);
            speech.onend = resolve;
            speech.onerror = reject;
            window.speechSynthesis.speak(speech);
        });
    };

    const startListening = async () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition.current = new SpeechRecognition();
        recognition.current.continuous = false;
        recognition.current.interimResults = false;
        recognition.current.lang = "en-US";
        await recognition.current.start();

        recognition.current.onresult = async (event) => {
            const transcript = event.results[event.results.length - 1][0].transcript.trim();
            console.log("Recognized:", transcript);

            if (ws.current && ws.current.readyState === WebSocket.OPEN) {
              await  ws.current.send(transcript);
            } else {
                console.warn("WebSocket is not open. Could not send answer.");
            }
        };
    };

    //  Start Interview Function
    const handleStartInterview = async () => {
        setIsReady(false);
        if (!ws.current || ws.current.readyState === WebSocket.CLOSED) {

            ws.current = new WebSocket(`ws://127.0.0.1:8000/interview`);
            console.log("Connnecte to websocket 1")
        }
        ws.current.onopen = () => console.log("Connected to interview WebSocket");
        ws.current.onmessage = async (event) => {
            const eventdata = event.data.trim();
            if (responseType === 1) {

                await textToSpeech(eventdata);
                setResponseType(0);
                startListening();
            } else {
                await textToSpeech(eventdata);
                setResponseType(1);
            }
        };
    };

    async function endSession(){
        setIsReady(true);
        window.speechSynthesis.cancel();
        if (ws.current && ws.current.readyState === WebSocket.OPEN) {
            ws.current.close();
            console.log("WebSocket closed.");
        }

        const email = localStorage.getItem("jobreadyproEmail");
    
        try{
        console.log(email)
         const req = await axios.post("http://127.0.0.1:8000/summary", {
            email: email
            });
            console.log(req)
        }catch(err){
            console.log(err)
        }
    
        
    }

    return (
        <div className = "body">
           <div className="headers_interview_page">
                <NavLink to="/interviewForm"><Backtbtn /></NavLink>
            </div>
            <div className="interviewInstruction">
                <p>1. Press Reddy to start interview and end session to end the session</p>
                <p>2. Response depends on internet speed and may take minutes in some cases</p>
            </div>
                <h1>Real Time Interview with face analysis</h1>           
            <div className="video">
                <Video />
            </div>
            
            <div className="buttons">
                {isReady && <button onClick={handleStartInterview}>Reddy</button>}         
                <NavLink to="/interviewForm"><button onClick={endSession}>End Session</button></NavLink>
            </div>            
        </div>
    )
}

export default Interview