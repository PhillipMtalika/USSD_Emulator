"use client";

import { useEffect, useState } from 'react';
import { DeviceFrameset } from 'react-device-frameset';
import 'react-device-frameset/styles/marvel-devices.min.css';

const App = () => {
    const [isMounted, setIsMounted] = useState(false);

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

    return (
        <DeviceFrameset
            device="iPhone X" 
            landscape={false} // Set to true if you want landscape mode
            width={375} // Example width for iPhone X in pixels
            height={812} // Example height for iPhone X in pixels
            zoom={1} // Optional zoom level; you can adjust as needed
        >
            <div className="flex flex-col items-center justify-center h-full">
                <h1 className="text-2xl font-bold mb-4">Welcome to Kakupay USSD Simulator</h1>
                <div className="w-full p-4 bg-white rounded-lg shadow-md">
                    <p>Hello world</p>
                </div>
            </div>
        </DeviceFrameset>
    );
};

export default App;
