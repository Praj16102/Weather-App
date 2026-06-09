const apiKey = "68b523aa13b74eb593233603260906";


async function getWeather(){

    let city = document.getElementById("city").value;


    if(city === ""){
        alert("Enter city name");
        return;
    }


    let url =
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;



    try{


        let response = await fetch(url);


        let data = await response.json();



        if(data.error){

            alert(data.error.message);
            return;

        }



        document.getElementById("location").innerHTML =
        data.location.name + ", " + data.location.country;



        document.getElementById("temp").innerHTML =
        Math.round(data.current.temp_c) + "°C";



        document.getElementById("condition").innerHTML =
        data.current.condition.text;



        document.getElementById("humidity").innerHTML =
        "💧 " + data.current.humidity + "%";



        document.getElementById("wind").innerHTML =
        "🌬 " + data.current.wind_kph + " km/h";



        document.getElementById("pressure").innerHTML =
        "🌡 " + data.current.pressure_mb + " hPa";



        document.getElementById("icon").src =
        "https:" + data.current.condition.icon;



    }
    catch(error){

        console.log(error);

        alert("Unable to fetch weather");

    }

}





// Auto detect current location

window.onload = function(){


navigator.geolocation.getCurrentPosition(async(position)=>{


let lat = position.coords.latitude;

let lon = position.coords.longitude;



let url =
`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}&aqi=yes`;



let response = await fetch(url);


let data = await response.json();



document.getElementById("location").innerHTML =
data.location.name;



document.getElementById("temp").innerHTML =
Math.round(data.current.temp_c)+"°C";



document.getElementById("condition").innerHTML =
data.current.condition.text;



document.getElementById("humidity").innerHTML =
"💧 "+data.current.humidity+"%";



document.getElementById("wind").innerHTML =
"🌬 "+data.current.wind_kph+" km/h";



document.getElementById("pressure").innerHTML =
"🌡 "+data.current.pressure_mb+" hPa";



document.getElementById("icon").src =
"https:"+data.current.condition.icon;



});


}