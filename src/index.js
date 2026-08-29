

const apiKey = "XXEC24UHF3CV4XMVKGBFNFY6H"


async function getWeather() {
    const place = "kasoa" //document.getElementById("location").value;

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}?key=${apiKey}`
    try {
        await fetch(url)
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log("There was an error fetching data.",error)
    }
}

