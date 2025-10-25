import React, { useState } from "react";
import "./App.css";

function App() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [salary, setSalary] = useState("");
    const [existingEMI, setExistingEMI] = useState("");
    const [loanAmount, setLoanAmount] = useState("");
    const [result, setResult] = useState("");

    const checkEligibility = () => {
        // Validate inputs
        if (!name || !age || !salary || !loanAmount) {
            setResult("❌ Please fill in all fields.");
            return;
        }

        const ageNum = Number(age);
        const salaryNum = Number(salary);
        const existingEMINum = Number(existingEMI);
        const loanAmountNum = Number(loanAmount);

        // Calculate proposed EMI as a rough estimate
        const proposedEMI = loanAmountNum / 12; // simple assumption

        const DTI = ((existingEMINum + proposedEMI) / salaryNum) * 100;

        // Check conditions
        if (ageNum < 21 || ageNum > 60) {
            setResult("❌ Not Eligible: Age must be between 21 and 60.");
        } else if (DTI > 60) {
            setResult("❌ Not Eligible: Debt-to-Income Ratio exceeds 60%.");
        } else if (loanAmountNum > 10 * salaryNum) {
            setResult("❌ Not Eligible: Loan exceeds 10× Monthly Salary.");
        } else {
            setResult("✅ Eligible for Loan!");
        }
    };

    return ( <
        div className = "app" >
        <
        h1 > 🏦Loan Eligibility Checker < /h1>

        <
        div className = "form" >
        <
        input type = "text"
        placeholder = "Name"
        value = { name }
        onChange = {
            (e) => setName(e.target.value) }
        /> <
        input type = "number"
        placeholder = "Age"
        value = { age }
        onChange = {
            (e) => setAge(e.target.value) }
        /> <
        input type = "number"
        placeholder = "Monthly Salary"
        value = { salary }
        onChange = {
            (e) => setSalary(e.target.value) }
        /> <
        input type = "number"
        placeholder = "Existing EMI / Debts"
        value = { existingEMI }
        onChange = {
            (e) => setExistingEMI(e.target.value) }
        /> <
        input type = "number"
        placeholder = "Loan Amount Requested"
        value = { loanAmount }
        onChange = {
            (e) => setLoanAmount(e.target.value) }
        />

        <
        button onClick = { checkEligibility } > Check Loan Eligibility < /button>

        <
        h2 style = {
            {
                color: result.startsWith("✅") ? "green" : "red",
            }
        } >
        { result } <
        /h2> <
        /div> <
        /div>
    );
}

export default App;