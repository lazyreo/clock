
function updateClock(){
    const now = new Date();

    let hoursNum = now.getHours();
    const meridiem = hoursNum >= 12 ? "PM" : "AM";
    hoursNum = hoursNum % 12 || 12;
    const hoursString = hoursNum.toString().padStart(2, "0");
    
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");

    const timeString = `${hoursString}:${minutes}:${seconds} ${meridiem}`;
    
    const clockDisplay = document.getElementById("clock");

    clockDisplay.textContent = timeString;
}


updateClock()

setInterval(updateClock)