import React, { useState } from 'react';
import Navbar from '../Components/navbar';

const Home = () => {
    const [count, setCount] = useState(0);
    const [factor, setFactor] = useState(1);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const resetCount = () => {
        setCount(0);
    };

    const increaseByFactor = () => {
        setCount(count + Number(factor));
    };

    const decreaseByFactor = () => {
        setCount(count - Number(factor));
    };

    return (
        <div
            className="relative min-h-screen bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage:
                "url('https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1740&q=80')",
}}

        >
            {/* Optional overlay to improve readability */}
            <div className="absolute inset-0 bg-white bg-opacity-60 backdrop-blur-sm"></div>

            <div className="relative z-10">
                <Navbar />
                <div>
                    <div className="flex justify-center mr-10">
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-black ml-10 mt-10">
                            Counter
                        </h3>
                    </div>

                    <div className="flex justify-center mt-10">
                        <button
                            onClick={increment}
                            className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                        >+</button>
                        <span className="mx-4 text-2xl text-black">{count}</span>
                        <button
                            onClick={decrement}
                            className="text-white ml-2 bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                        >-</button>
                    </div>

                    {/* Custom Factor Input */}
                    <div className="flex justify-center items-center mt-10 space-x-6">
                        <input
                            type="number"
                            value={factor}
                            onChange={(e) => setFactor(e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 w-24 text-center"
                            placeholder="Input"
                        />
                        <button
                            onClick={increaseByFactor}
                            className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                        >+ Factor</button>
                        <button
                            onClick={decreaseByFactor}
                            className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 ml-2 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                        >– Factor</button>
                    </div>

                    <div className="flex justify-center mt-10">
                        <button
                            onClick={resetCount}
                            className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                        >Reset</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
