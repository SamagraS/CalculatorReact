const API_URL= "http://localhost:8080/calculate"

export async function evaluateExpression(expression){
    const response=await fetch(API_URL,{
        method: "POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            expression: expression
        })
    });

    if(!response.ok){
        throw new Error("Calculation failed");
    }
    const data=await response.json();
    return data;
}