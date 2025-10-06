let SearchValue = document.getElementById("ValueSearch");
let CityName = document.getElementById("cityName");
let temp = document.getElementById("temp");
let weatherDescription = document.getElementById("weatherDesc");
let humidity = document.getElementById("Humidity");
let clouds = document.getElementById("cloud");
let pressure = document.getElementById("Pressure");
let form = document.querySelector("form");
let main = document.querySelector("main");

form.addEventListener('submit',(event)=>{
    event.preventDefault();
    if(SearchValue.value != ""){
        searchweather()
    }
});

let id =  '9fbf4563751d35226b84fce141460d14';
let url = 'https://api.openweathermap.org/data/2.5/weather?units=metric&appid='+id;

const searchweather = ()=>{
    fetch(url + '&q=' + SearchValue.value)
    .then(responsive => responsive.json())
    .then(data => {
        console.log(data);
        if(data.cod == 200){
            CityName.querySelector('figcaption').innerText = data.name;
            CityName.querySelector('img').src = 'https://flagsapi.com/'+data.sys.country+'/shiny/32.png';
            temp.querySelector('img').src = 'https://openweathermap.org/img/wn/'+data.weather[0].icon+'@4x.png';
            temp.querySelector('span').innerText = data.main.temp;
            weatherDescription.innerText = data.weather[0].description;
            clouds.innerText = data.clouds.all;
            humidity.innerText = data.main.humidity;
            pressure.innerText = data.main.pressure;
        }else{
            main.classList.add('errorr');
            setTimeout(()=>{
                main.classList.remove('errorr');
            },1000);
        }
        SearchValue.innerText = "";
    })
}