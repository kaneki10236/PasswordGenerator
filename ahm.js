function generatePassword() {
    let s = document.getElementById("passlen").value;
    
    // Validate that s is a number and between 1 and 8
    s = Number(s);
    if (isNaN(s) || s < 6 || s > 15) {
        alert("Password length must be a number between 6 and 15.");
        return;
    }
    
    let letCheckbox = document.getElementById("letters");
    let numCheckbox = document.getElementById("numbers");
    let mixCheckbox = document.getElementById("mixed");
    let password = '';

    if(letCheckbox.checked){
        console.log("Generating password with letters only");
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        for (let i = 0; i < s; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            password += characters[randomIndex];
        }
    }
    else if(numCheckbox.checked){
        console.log("Generating password with numbers only");
        const numbers = '0123456789';
        for (let i = 0; i < s; i++) {
            const randomIndex = Math.floor(Math.random() * numbers.length);
            password += numbers[randomIndex];
        }
    }
    else if(mixCheckbox.checked){
        console.log("Generating password with mixed characters");
        const mixed = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < s; i++) {
            const randomIndex = Math.floor(Math.random() * mixed.length);
            password += mixed[randomIndex];
        }
    }
    document.getElementById("result").value = password;
}

function copyPassword() {
    const resultField = document.getElementById("result");
    if (resultField.value) {
        resultField.select();
        document.execCommand("copy");
        alert("Password copied to clipboard!");
    } else {
        alert("Please generate a password first!");
    }
}