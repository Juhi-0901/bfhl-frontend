async function sendData() {
    const input = document.getElementById("inputData").value;
    const output = document.getElementById("output");

    try {
        const response = await fetch("http://localhost:3000/bfhl", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: input
        });

        const data = await response.json();
        output.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        output.textContent = "Error calling API";
    }
}