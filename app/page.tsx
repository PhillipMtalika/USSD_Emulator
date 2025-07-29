"use client";

import { useEffect, useState } from "react";
import { DeviceFrameset } from "react-device-frameset";
import "react-device-frameset/styles/marvel-devices.min.css";
import "react-device-frameset/styles/device-selector.min.css";
import "./globals.css";

const DEVICE_OPTIONS = [
    { name: "iPhone X" },
    { name: "Galaxy Note 8" },
    { name: "Nexus 5" },
    { name: "HTC One" },
    { name: "MacBook Pro" },
    { name: "Classic Nokia" }, // new
];

// Only include device names that DeviceFramesetProps accepts directly
// (iPhone X, Galaxy Note 8, Nexus 5, HTC One, MacBook Pro)
type DeviceName = "iPhone X" | "Galaxy Note 8" | "Nexus 5" | "HTC One" | "MacBook Pro" | "Classic Nokia";

const App = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [ussdInput, setUssdInput] = useState("*3008#"); 
    const [response, setResponse] = useState("Enter *3008# to start");
    const [sessionId, setSessionId] = useState(() => generateSessionId()); 
    const [isFirstRequest, setIsFirstRequest] = useState(true);
    const [device, setDevice] = useState<DeviceName>("iPhone X");
    const [landscape, setLandscape] = useState(false);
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
        if (isFirstRequest && ussdInput !== "*3008#") {
            setResponse("Please enter *3008# to start.");
            return;
        }

        const requestBody = {
            msisdn: "265883156868",
            //msisdn: "265991187626",  //agent
            sessionid: sessionId,
            body: ussdInput,
            appKey: "123456789",
            appPass: "qwerty",
            appIP: "127.0.0.1",
            msg: "",
            type: 2,
        };

        try {
            console.log("Sending request:", requestBody);

            const response = await fetch("/api/ussd", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            });

            if (!response.ok) {
                throw new Error(`Network response was not ok: ${response.statusText}`);
            }

            const data = await response.json();
            console.log("Received response:", data);

            setResponse(data.body || "Unexpected response format");
            setIsFirstRequest(false);
        } catch (error) {
            setResponse("Error: Could not connect to backend");
            console.error("Request failed", error);
        }
    };

    const handleCancel = () => {
        setUssdInput("*3008#"); // Reset to initial prompt
        setResponse("Enter *3008# to start");
        setIsFirstRequest(true);
    };

    const handleKeypadInput = (val: string) => {
        setUssdInput((prev) => prev + val);
    };
    const handleKeypadBackspace = () => {
        setUssdInput((prev) => prev.slice(0, -1));
    };

    // Helper function to format response as a list
    const formatResponseAsList = (response: string) => {
        const lines = response.split("\n");
        return lines.map((line, index) => <li key={index} className="mb-1">{line}</li>);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
            <div className="mb-6 flex flex-wrap gap-4 items-center justify-center">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Device</label>
                    <select
                        className="border border-gray-300 rounded-lg p-2 min-w-[140px]"
                        value={device}
                        onChange={e => {
                            setDevice(e.target.value as DeviceName);
                        }}
                    >
                        {DEVICE_OPTIONS.map(opt => (
                            <option key={opt.name} value={opt.name}>{opt.name}</option>
                        ))}
                    </select>
                </div>
                {device !== "Classic Nokia" && (
                    <div className="flex flex-col items-center">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Orientation</label>
                        <button
                            className={`border border-gray-300 rounded-lg px-4 py-2 transition font-sans ${landscape ? 'bg-gray-300' : 'bg-white'} hover:bg-gray-200`}
                            onClick={() => setLandscape(l => !l)}
                        >
                            {landscape ? "Landscape" : "Portrait"}
                        </button>
                    </div>
                )}
            </div>
            {device === "Classic Nokia" ? (
                <div className="flex flex-col items-center justify-center" style={{ width: 260 }}>
                    {/* KG105 Realistic Frame */}
                    <div className="relative flex flex-col items-center" style={{ width: 220, height: 480 }}>
                        {/* Phone Body (SVG) */}
                        <svg width="220" height="480" viewBox="0 0 220 480" className="absolute left-0 top-0 z-0">
                            <defs>
                                <radialGradient id="bodyGradient" cx="50%" cy="30%" r="80%">
                                    <stop offset="0%" stopColor="#444" />
                                    <stop offset="100%" stopColor="#18191a" />
                                </radialGradient>
                                <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#fff" stopOpacity="0.25" />
                                    <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <rect x="10" y="10" rx="40" ry="40" width="200" height="460" fill="url(#bodyGradient)" stroke="#222" strokeWidth="4" />
                            {/* Glossy effect */}
                            <rect x="20" y="20" rx="30" ry="30" width="180" height="80" fill="url(#gloss)" />
                            {/* Speaker slot */}
                            <rect x="95" y="32" rx="2" ry="2" width="30" height="7" fill="#222" />
                        </svg>
                        {/* KG105 label */}
                        <span className="absolute top-[38px] right-[30px] text-xs text-gray-200 font-bold select-none z-10">KG105</span>
                        {/* Enlarged Screen */}
                        <div className="absolute left-1/2 top-[45px] -translate-x-1/2 bg-white border-4 border-blue-300 rounded-md w-[170px] h-[120px] flex flex-col items-center justify-center text-gray-900 text-xs font-mono p-2 z-10 shadow-lg overflow-hidden" style={{ boxShadow: '0 0 8px #a3e635' }}>
                            <div className="w-full h-full flex flex-col justify-between">
                                <div className="flex-1 overflow-y-auto break-words text-[13px] leading-tight text-gray-800" style={{ wordBreak: 'break-word', whiteSpace: 'pre-wrap' }}>
                                    {response.includes("\n") ? (
                                        <ul className="pl-0 list-none text-gray-700 mb-1 text-xs">
                                            {formatResponseAsList(response)}
                                        </ul>
                                    ) : (
                                        <p className="text-gray-700 mb-1 text-xs">{response}</p>
                                    )}
                                </div>
                                <div className="w-full text-right text-blue-700 text-xs truncate">{ussdInput}</div>
                            </div>
                        </div>
                        {/* KGTEL logo */}
                        <span className="absolute left-1/2 top-[150px] -translate-x-1/2 text-lg font-black tracking-widest text-white select-none z-10" style={{ fontFamily: 'Arial Black, Arial, sans-serif', letterSpacing: '0.15em' }}>KGTEL</span>
                        {/* Keypad area (no arrows/softkeys) */}
                        <div className="absolute left-1/2 top-[185px] -translate-x-1/2 z-10 flex flex-col items-center w-full">
                            {/* Only call, OK, end buttons */}
                            <div className="flex w-[140px] justify-between mb-2">
                                <button className="call-btn" onClick={handleSend}>&#128222;</button>
                                <button className="ok-btn">OK</button>
                                <button className="end-btn" onClick={handleCancel}>&#9747;</button>
                            </div>
                            {/* Keypad */}
                            <div className="grid grid-cols-3 gap-2 mb-2 mt-1">
                                {/* Row 1 */}
                                <button className="keypad-btn" onClick={() => handleKeypadInput("1")}>1<br /><span className="text-[10px]">. ,</span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("2")}>2<br /><span className="text-[10px]">abc<br /> 
</span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("3")}>3<br /><span className="text-[10px]">def<br /> 
</span></button>
                                {/* Row 2 */}
                                <button className="keypad-btn" onClick={() => handleKeypadInput("4")}>4<br /><span className="text-[10px]">ghi<br /> 
</span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("5")}>5<br /><span className="text-[10px]">jkl<br /> 
</span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("6")}>6<br /><span className="text-[10px]">mno<br /> 
</span></button>
                                {/* Row 3 */}
                                <button className="keypad-btn" onClick={() => handleKeypadInput("7")}>7<br /><span className="text-[10px]">pqrs<br /> 
</span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("8")}>8<br /><span className="text-[10px]">tuv<br /> 
</span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("9")}>9<br /><span className="text-[10px]">wxyz<br /> 
</span></button>
                                {/* Row 4 */}
                                <button className="keypad-btn" onClick={() => handleKeypadInput("*")}>*<br /><span className="text-[10px]">+</span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("0")}>0<br /><span className="text-[10px]"> </span></button>
                                <button className="keypad-btn" onClick={() => handleKeypadInput("#")}>#<br /><span className="text-[10px]">_</span></button>
                            </div>
                        </div>
                    </div>
                    <style jsx>{`
                        .keypad-btn {
                            width: 54px;
                            height: 44px;
                            background: linear-gradient(180deg, #444 0%, #222 100%);
                            color: #fff;
                            border-radius: 16px;
                            border: 2px solid #222;
                            font-size: 1.2rem;
                            font-weight: bold;
                            box-shadow: 0 2px 6px #000a, 0 1px 0 #fff3 inset;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            margin: 0 2px;
                            position: relative;
                            overflow: hidden;
                        }
                        .keypad-btn:active {
                            background: #666;
                        }
                        .keypad-btn span {
                            color: #b0b0b0;
                            font-size: 0.7em;
                            font-weight: normal;
                        }
                        .call-btn {
                            width: 38px;
                            height: 32px;
                            background: linear-gradient(180deg, #38a169 0%, #185c1e 100%);
                            color: #fff;
                            border-radius: 10px;
                            border: 2px solid #185c1e;
                            font-size: 1.1rem;
                            font-weight: bold;
                            box-shadow: 0 2px 4px #185c1e88;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        }
                        .end-btn {
                            width: 38px;
                            height: 32px;
                            background: linear-gradient(180deg, #e53e3e 0%, #a00 100%);
                            color: #fff;
                            border-radius: 10px;
                            border: 2px solid #a00;
                            font-size: 1.1rem;
                            font-weight: bold;
                            box-shadow: 0 2px 4px #a00a;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        }
                        .ok-btn {
                            width: 38px;
                            height: 32px;
                            background: linear-gradient(180deg, #eee 0%, #bbb 100%);
                            color: #222;
                            border-radius: 10px;
                            border: 2px solid #888;
                            font-size: 1.1rem;
                            font-weight: bold;
                            box-shadow: 0 2px 4px #8888;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        }
                    `}</style>
                </div>
            ) : (
                <DeviceFrameset
                    device={device as Exclude<DeviceName, "Classic Nokia">}
                    landscape={landscape}
                    style={{ backgroundColor: "#f0f0f0" }}
                >
                    <div className="flex items-center justify-center h-full p-4">
                        <div
                            className="bg-gray-50 rounded-lg shadow-lg p-6 w-full max-w-md border border-gray-300"
                            style={{ margin: "0 auto" }}
                        >
                            {/* Response Section */}
                            <h2 className="text-lg font-semibold mb-2">Response</h2>
                            {response.includes("\n") ? (
                                <ul className="pl-0 list-none text-gray-700 mb-4">
                                    {formatResponseAsList(response)}
                                </ul>
                            ) : (
                                <p className="text-gray-700 mb-4">{response}</p>
                            )}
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
            )}
        </div>
    );
};

// Helper function to generate a unique session ID
const generateSessionId = () => {
    return Math.random().toString(36).substring(2, 18) + Date.now().toString(36);
};

export default App;
