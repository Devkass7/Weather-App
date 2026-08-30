

const apiKey = "XXEC24UHF3CV4XMVKGBFNFY6H"

let weatherData = ''

const celcius = "&#x2103";
let unit  = "F"

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

async function getWeather() {
    const place = document.getElementById("location").value;

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}?key=${apiKey}`
    try {
        const response = await fetch(url)
        weatherData = await response.json()
        
    } catch (error) {
        console.log("There was an error fetching data.",error)
    }

    if(!place){
        alert("Enter location to proceed.")
    }else{
        mainContent()
    futureCast()
    }
    
   
}


function mainContent(){
    const main = document.getElementById("main");
    const newDiv = document.createElement("div");
    newDiv.className = "now";

    if(unit === "C"){
        newDiv.innerHTML = ` 
    <h2>${Math.round(parseFloat((weatherData.days[0].temp)-32)/1.8)}&#x2103 </h2>
            <div class="top">
            <p>${weatherData.resolvedAddress} feels like ${Math.round(parseFloat((weatherData.days[0].feelslike)-32)/1.8)}&#x2103</p>
            <p>Humidity: ${weatherData.days[0].humidity}%</p>
            <p>Dew: ${weatherData.days[0].dew}%</p> </div>
            <div class="description">
            <p>Description: ${weatherData.description}</p></div>`
    }else{
           newDiv.innerHTML = ` 
    <h2>${weatherData.days[0].temp} F</h2>
            <div class="top">
            <p>${weatherData.resolvedAddress} feels like ${weatherData.days[0].feelslike}F</p>
            <p>Humidity: ${weatherData.days[0].humidity}%</p>
            <p>Dew: ${weatherData.days[0].dew}%</p> </div>
            <div class="description">
            <p>Description: ${weatherData.description}</p></div>`
    }
    

    main.innerHTML = "";

    main.appendChild(newDiv)
}

function futureCast(){

    const f = document.createElement("div");
    f.className = "future";

    const future = document.getElementById("aside");
    
    function weatherInfo(day, temp, date,feelslike) {
  this.day = day;
  this.date = date;
  this.temp = temp;
  this.feelslike = feelslike

  this.createCard = function() {
    const daydata = {
      "day": this.day,
      "date":this.date,
      "temp": this.temp,
      "feelslike": this.feelslike
    };
    return daydata;
  };
}


const info = []

for (let i = 1; i < weatherData.days.length -8; i++) {
  const day = weatherData.days[i].datetime;
  const dayName = days[new Date(day).getDay()];
  const temperature = weatherData.days[i].temp;
  const feelslike = weatherData.days[i].feelslike;
  

  const item1 = new weatherInfo(dayName, temperature,day, feelslike);
  info.push(item1.createCard());
}

 future.innerHTML = "";
info.map(element => {
   
     const f = document.createElement("div");
    f.className = "future";
    if(unit === "C"){
         f.innerHTML = `
             <p class="day">${element.day} ${element.date}</p>
          <h3>Temperature: ${Math.round(parseFloat((element.temp)-32)/1.8)}&#x2103</h3>
           
            <p>Would feel like ${Math.round(parseFloat((element.feelslike)-32)/1.8)}&#x2103</p>`
    }else{
 f.innerHTML = `
             <p class="day">${element.day}, ${element.date}</p>
          <h3>Temperature: ${element.temp}F</h3>
           
            <p>Would feel like ${element.feelslike}F</p>`

        }
   


    future.appendChild(f)
    document.querySelector(".info").innerHTML= '<h2>WEATHER FORECAST FOR THE NEXT SIX DAYS '
})
}

const c  = document.getElementById("c");
const f  = document.getElementById("f");

c.addEventListener("click", () => {
    c.style.backgroundColor = "#ffff02"
    f.style.backgroundColor = "#fff"
    unit= "C"
    getWeather()

})

f.addEventListener("click", () => {
    f.style.backgroundColor = "#ffff02"
    c.style.backgroundColor = "#fff"
    unit = "F"
    getWeather()

})




document.getElementById("get-weather").addEventListener("click", (e) => {
    e.preventDefault();
    

    getWeather()

  
})

