"use client";

import { useEffect, useState } from 'react';
import { DeviceFrameset } from 'react-device-frameset';
import 'react-device-frameset/styles/marvel-devices.min.css';

const App = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [ussdInput, setUssdInput] = useState('');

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
        alert(`Sending USSD Code: ${ussdInput}`);
        // Add functionality to send the USSD code
    };

    const handleCancel = () => {
        setUssdInput('');
        alert('Cancelled');
    };

    return (
        <DeviceFrameset
            device="iPhone X"
            landscape={false}
            width={375}
            height={812}
            zoom={1}
        >
            <div className="flex flex-col items-center justify-between h-full p-4">
                <div className="w-full mb-4">
                    <h1 className="text-xl font-bold">USSD Menu</h1>
                    <div className="bg-gray-200 rounded-lg shadow-md p-4 mt-2">
                        <p className="text-sm text-gray-600">Enter your USSD code below:</p>
                        <input
                            type="text"
                            value={ussdInput}
                            onChange={(e) => setUssdInput(e.target.value)}
                            className="border border-gray-300 rounded-lg p-2 mt-2 w-full"
                            placeholder="*3008#"
                        />
                    </div>
                </div>

                {/* Modern Card with USSD Response */}
                <div className="bg-white rounded-lg shadow-lg p-4 w-full max-w-xs">
                    <h2 className="text-lg font-semibold mb-2">Response</h2>
                    <p className="text-gray-700 mb-2">
                        This area will display the response from the USSD request.
                    </p>
                    <p className="text-gray-600">
                        Expected output: Balance: $10.00
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex justify-between w-full max-w-xs mt-4">
                    <button 
                        className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                    <button 
                        className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition"
                        onClick={handleSend}
                    >
                        Send
                    </button>
                </div>
            </div>
        </DeviceFrameset>
    );
};

export default App;
