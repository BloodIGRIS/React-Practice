import React, { useState } from "react";

function ToggleButton() {

    // State for toggle button
    const [isOn, setIsOn] = useState(false);

    // Toggle ON/OFF
    const toggle = () => {
        setIsOn(!isOn);
    };

    return (
        <div>
            <h2>Toggle Button</h2>

            <button onClick={toggle}>
                {isOn ? "Turn OFF" : "Turn ON"}
            </button>

            <p>Status: {isOn ? "ON" : "OFF"}</p>

            {/* && Conditional Rendering */}
            {isOn && <p>Extra content visible when ON</p>}
        </div>
    );
}

export default ToggleButton;