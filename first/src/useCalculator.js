import {useState} from "react";
import {evaluateExpression} from "./calculatorApi.js"

export function useCalculator(){
    const [expression,setExpression]=useState("");
    const [result,setResult]=useState("");
    const [isLoading,setIsLoading]=useState(false);
    const [history, setHistory] = useState([]);
    async function handleInput(value){

        if(value ==="C"){
            setExpression("");
            setResult("");
            return;
        }
        if(value === "DEL"){
            setExpression((prev) =>prev.slice(0,-1));
            return;
        }
        if(value === "="){
            if(!expression) return;
            try{
                setIsLoading(true);
                const response=await evaluateExpression(expression);
                setResult(response.result);

                setHistory((prev) => [
                `${expression} = ${response.result}`,...prev]);
            }catch (error){
                console.log(error);
                setResult("Error");
            } finally {
                setIsLoading(false);
            }
            return;
        }
        setExpression((prev)=>prev+value);
    }
    return{
        expression,
        result,
        history,
        isLoading,
        handleInput
    };
}