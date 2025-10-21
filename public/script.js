let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = '';
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', async (e) => {
        const value = e.target.innerHTML;

        if (value === '=') {
            try {
                const expression = string;
                const result = eval(string);
                string = result;
                input.value = result;

                // 🔥 Send to backend
                await saveCalculation(expression, result);

            } catch (err) {
                input.value = "Error";
                console.error("Calculation error:", err);
            }

        } else if (value === 'AC') {
            string = "";
            input.value = string;

        } else if (value === 'Del') {
            string = string.substring(0, string.length - 1);
            input.value = string;

        } else {
            string += value;
            input.value = string;
        }
    });
});


// 🧩 Async function to send calculation to backend
async function saveCalculation(expression, result) {
    try {
        const res = await fetch('/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ expression, result })
        });

        const data = await res.json();
        if (data.success) {
            console.log("✅ Calculation saved:", expression, '=', result);
        } else {
            console.warn("⚠️ Failed to save:", data.message);
        }
    } catch (err) {
        console.error("❌ Error saving calculation:", err);
    }
}
