"use client";

import { useEffect, useState } from 'react';
import { DeviceFrameset } from 'react-device-frameset';
import 'react-device-frameset/styles/marvel-devices.min.css';
import './globals.css';

const App = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [ussdInput, setUssdInput] = useState('*3008#'); // Default prompt for first input
    const [response, setResponse] = useState('Enter *3008# to start');
    const [sessionId, setSessionId] = useState('17262298160127841'); // Simulated session ID
    const [isFirstRequest, setIsFirstRequest] = useState(true); // Track if it's the first interaction

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-100">
                Loading...
            </div>
        );
    }

    const handleSend = async () => {
        if (isFirstRequest && ussdInput !== '*3008#') {
            setResponse('Please enter *3008# to start.');
            return;
        }

        const requestBody = {
            msisdn: "265994806520",
            sessionid: sessionId,
            body: ussdInput,
            appKey: "123456789",
            appPass: "qwerty",
            appIP: "127.0.0.1",
            msg: "",
            type: 2
        };

        try {
            console.log("Sending request:", requestBody);

            const response = await fetch("http://192.168.98.94/kakupay/ussd/app/index.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                throw new Error(`Network response was not ok: ${response.statusText}`);
            }

            const data = await response.json();
            console.log("Received response:", data);

            setResponse(data.body || "Unexpected response format"); // Display backend response or error message
            setIsFirstRequest(false); // Update to allow further interactions

        } catch (error) {
            setResponse("Error: Could not connect to backend");
            console.error("Request failed", error);
        }
    };

    const handleCancel = () => {
        setUssdInput('*3008#'); // Reset to initial prompt
        setResponse('Enter *3008# to start');
        setIsFirstRequest(true); // Reset first request flag
    };

    return (
        <DeviceFrameset
            device="iPhone X"
            landscape={false}
            width={375}
            height={812}
            zoom={1}
            style={{ backgroundColor: '#f0f0f0' }}
        >
            <div className="flex items-center justify-center h-full p-4">
                <div className="bg-gray-50 rounded-lg shadow-lg p-6 w-full max-w-md border border-gray-300" style={{ margin: '0 auto' }}>
                    {/* Response Section */}
                    <h2 className="text-lg font-semibold mb-2">Response</h2>
                    <p className="text-gray-700 mb-4">{response}</p>
                    
                    {/* Input Field */}
                    <input
                        type="text"
                        value={ussdInput}
                        onChange={(e) => setUssdInput(e.target.value)}
                        className="border border-gray-300 rounded-lg p-2 w-full mb-4 font-sans"
                        placeholder="*3008#"
                    />

                    {/* Buttons */}
                    <div className="flex justify-between w-full">
                        <button 
                            className="border border-gray-300 py-2 px-4 rounded-lg transition hover:bg-gray-200 font-sans"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                        <button 
                            className="border border-gray-300 py-2 px-4 rounded-lg transition hover:bg-gray-200 font-sans"
                            onClick={handleSend}
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </DeviceFrameset>
    );
};

export default App;
