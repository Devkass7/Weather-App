

const apiKey = "XXEC24UHF3CV4XMVKGBFNFY6H"

let weatherData = ''

async function getWeather() {
    const place = "kasoa" //document.getElementById("location").value;

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}?key=${apiKey}`
    try {
        const response = await fetch(url)
        weatherData = await response.json()
        
    } catch (error) {
        console.log("There was an error fetching data.",error)
    }

    mainContent()
    console.log(weatherData)
}


function mainContent(){
    const main = document.getElementById("main");
    const newDiv = document.createElement("div");
    newDiv.className = "now";
    newDiv.innerHTML = ` <h2>${weatherData.days[0].temp}</h2>
            <div class="top">
            <p>${weatherData.resolvedAddress} feels like ${weatherData.days[0].feelslike}</p>
            <p>Humidity: ${weatherData.days[0].humidity}</p>
            <p>Dew: ${weatherData.days[0].dew}</p> </div>
            <div class="description">
            <p>Decription: ${weatherData.description}</p></div>`

    main.appendChild(newDiv)
}





document.getElementById("get-weather").addEventListener("click", (e) => {
    e.preventDefault();

    getWeather()

  
})

