import React, { useState, useEffect } from "react";

function LiveClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // Update time every second
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        // Cleanup when component unmounts
        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <h2>Live Clock</h2>
            <p>Current Time: {time.toLocaleTimeString()}</p>
        </div>
    );
}

export default LiveClock;