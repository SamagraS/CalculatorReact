import {useCalculator} from "./useCalculator.js"
import { useState } from "react";
import "./Calculator.css"

function Calculator(){
    const [showHistory, setShowHistory] = useState(false);
    const{
        expression,result,history,handleInput,isLoading
    } = useCalculator();

    const buttons=[
        "sin(",
        "cos(",
        "tan(",
        "sqrt(",

        "log(",
        "^",

        "(",
        ")",

        "7",
        "8",
        "9",
        "/",

        "4",
        "5",
        "6",
        "*",
        
        "1",
        "2",
        "3",
        "-",

        "0",
        ".",
        "+",
        "=",

        "C",
        "DEL"
        

    ];

    return(
        <div className="calculatorLayout">
        <div className="calculator">
            <h1>Scientific Calculator</h1>
            <button className="historyToggle"
                 onClick={() => setShowHistory(!showHistory)}>
                {showHistory ? "Hide History" : "Show History"}
            </button>
            <div className="display">
                <div className="expression">
                    {expression || "0"}
                </div>
                <div className="result">
                    {result}
                </div>
            </div>
            
            <div className="buttons">
                {
                    buttons.map((btn)=> (
                        <button
                         key={btn}
                         disabled={isLoading}
                         onClick={() =>handleInput(btn)}
                         className={
                            btn === "=" ? "equals" :
                            btn === "C" || btn === "DEL" ? "action" :
                            ["+","-","/","*","^"].includes(btn) ? "operator" :
                            ["sin(","cos(","tan(","sqrt(","log("].includes(btn) ? "function" :
                            ""
                         }
                          >
                            {btn}
                        </button>
                    )
                )
                }
            </div>
        </div>
        {
            showHistory && (
                <div className="historySidebar">

                    <h2>History</h2>

                    {
                        history.length === 0 ? (
                            <p>No calculations yet</p>
                        ) : (
                            history.map((item, index) => (
                                <div
                                    key={index}
                                    className="historyItem"
                                >
                                    {item}
                                </div>
                            ))
                        )
                    }

                </div>
            )
        }       
        </div>
    );
}

export default Calculator;
