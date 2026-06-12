const input = document.getElementById("input")
const btn = document.getElementById("btn")
const errTxt = document.getElementById("error-text")
let inputValue = 0

btn.addEventListener("click", function() {
    inputValue = parseFloat(input.value)
    if (Number.isNaN(inputValue)) {
        errTxt.textContent = `Current input is not a number!`
    } else {
        errTxt.textContent = ""
        document.getElementById("length-container").innerHTML = ``
        document.getElementById("volume-container").innerHTML = ``
        document.getElementById("mass-container").innerHTML = ``
        document.getElementById("length-container").innerHTML += convert("Length (Meter/Feet)", 3.281, "meters", "feets")
        document.getElementById("volume-container").innerHTML += convert("Volume (Liters/Gallons)", 0.264, "liters", "gallons")
        document.getElementById("mass-container").innerHTML += convert("Mass (Kilograms/Pounds)", 2.204, "kilograms", "pounds")
        input.value = ""
    }
})

function convert(h2, imperial, unit1, unit2) {
    return `<h2>${h2}</h2><p>${inputValue} ${unit1} = ${parseFloat(inputValue * imperial).toFixed(3)} ${unit2} | ${inputValue} ${unit2} = ${parseFloat(inputValue / imperial).toFixed(3)} ${unit1}</p>`
}