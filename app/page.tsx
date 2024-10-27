"use client";

import { useEffect, useState } from 'react';
import { DeviceFrameset } from 'react-device-frameset';
import 'react-device-frameset/styles/marvel-devices.min.css';
import './globals.css'; // Ensure this is included for custom fonts

const App = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [ussdInput, setUssdInput] = useState('');
    const [response, setResponse] = useState('Expected output: Balance: $10.00');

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

    const handleSend = () => {
        if (ussdInput) {
            setResponse(`You entered: ${ussdInput}`);
        } else {
            setResponse('Please enter a valid USSD code.');
        }
    };

    const handleCancel = () => {
        setUssdInput('');
        setResponse('Expected output: Balance: $10.00');
    };

    return (
        <DeviceFrameset
            device="iPhone X"
            landscape={false}
            width={375}
            height={812}
            zoom={1}
            style={{ backgroundColor: '#f0f0f0' }} // Adding a subtle background color
        >
            <div className="flex items-center justify-center h-full p-4"> {/* Added padding */}
                <div className="bg-gray-50 rounded-lg shadow-lg p-6 w-full max-w-md border border-gray-300" style={{ margin: '0 auto' }}>
                    {/* Response Section */}
                    <h2 className="text-lg font-semibold mb-2">Response</h2>
                    <p className="text-gray-700 mb-4">{response}</p>
                    
                    {/* Input Field */}
                    <input
                        type="text"
                        value={ussdInput}
                        onChange={(e) => setUssdInput(e.target.value)}
                        className="border border-gray-300 rounded-lg p-2 w-full mb-4 font-sans" // Font applied here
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
