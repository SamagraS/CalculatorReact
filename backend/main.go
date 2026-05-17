package main

import (
	"encoding/json"
	"log"
	"math"
	"net/http"
	"strings"

	"github.com/Knetic/govaluate"
)

type RequestBody struct {
	Expression string `json:"expression"`
}

type ResponseBody struct {
	Result interface{} `json:"result"`
}

func calculateHandler(w http.ResponseWriter, r *http.Request) {

	
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	w.Header().Set("Content-Type", "application/json")

	
	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	if r.Method != "POST" {

		http.Error(w, "Only POST allowed", http.StatusMethodNotAllowed)

		return
	}

	
	var body RequestBody

	err := json.NewDecoder(r.Body).Decode(&body)

	if err != nil {

		http.Error(w, "Invalid JSON", http.StatusBadRequest)

		return
	}


	expression := strings.ReplaceAll(body.Expression, "^", "**")

	
	functions := map[string]govaluate.ExpressionFunction{

		"sin": func(args ...interface{}) (interface{}, error) {

			return math.Sin(toFloat(args[0]) * math.Pi / 180), nil
		},

		"cos": func(args ...interface{}) (interface{}, error) {

			return math.Cos(toFloat(args[0]) * math.Pi / 180), nil
		},

		"tan": func(args ...interface{}) (interface{}, error) {

			return math.Tan(toFloat(args[0]) * math.Pi / 180), nil
		},

		"sqrt": func(args ...interface{}) (interface{}, error) {

			return math.Sqrt(toFloat(args[0])), nil
		},

		"log": func(args ...interface{}) (interface{}, error) {

			return math.Log10(toFloat(args[0])), nil
		},
	}

	
	exp, err := govaluate.NewEvaluableExpressionWithFunctions(
		expression,
		functions,
	)

	if err != nil {

		http.Error(w, "Invalid expression", http.StatusBadRequest)

		return
	}

	result, err := exp.Evaluate(nil)

	if err != nil {

		http.Error(w, "Calculation error", http.StatusBadRequest)

		return
	}

	response := ResponseBody{
		Result: result,
	}

	json.NewEncoder(w).Encode(response)
}

func toFloat(value interface{}) float64 {

	return value.(float64)
}

func main() {

	http.HandleFunc("/calculate", calculateHandler)

	log.Println("Server running on port 8080")

	http.ListenAndServe(":8080", nil)
}