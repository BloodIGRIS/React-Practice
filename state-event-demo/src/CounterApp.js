import React, { useState } from "react";

function CounterApp() {

    // State for counter
    const [count, setCount] = useState(0);

    // State for step value
    const [step, setStep] = useState(1);

    // Increment counter
    const increment = () => {
        setCount(count + step);
    };

    // Decrement counter
    const decrement = () => {
        setCount(count - step);
    };

    // Reset counter
    const reset = () => {
        setCount(0);
    };

    return (
        <div>
            <h2>Counter App</h2>

            <p>Count: {count}</p>

            <button onClick={increment}>+ Add</button>
            <button onClick={decrement}>- Subtract</button>
            <button onClick={reset}>Reset</button>

            <div>
                <label>
                    Step:
                    <input
                        type="number"
                        value={step}
                        onChange={(e) => setStep(Number(e.target.value))}
                    />
                </label>
            </div>
        </div>
    );
}

export default CounterApp;