const horas = document.getElementById('horas');
const minutos = document.getElementById('minutos');
const segundos = document.getElementById('segundos');

const relogio = setInterval(function time(){
    let dateToday = new Date();
    let hr = dateToday.getHours();
    let min = dateToday.getMinutes();
    let s = dateToday.getSeconds();

    if(hr < 10){
        hr = '0' + hr;
    }
    if(min < 10){
        min = '0' + min;
    }
    if(s < 10){
        s = '0' + s;
    }

    horas.textContent = hr;
    minutos.textContent = min;
    segundos.textContent = s;
})

//Data
const data = new Date();

const semana = document.getElementById('semana');
let sem = data.getDay();
sem = sem == 0 ? 'Domingo' : sem;
sem = sem == 1 ? 'Segunda-feira' : sem;
sem = sem == 2 ? 'Terça-feira' : sem;
sem = sem == 3 ? 'Quarta-feira' : sem;
sem = sem == 4 ? 'Quinta-feira' : sem;
sem = sem == 5 ? 'Sexta-feira' : sem;
sem = sem == 6 ? 'Sábado' : sem;
semana.innerHTML = `${sem},`;


const dia = document.getElementById('dia');
let d = data.getDate()
dia.innerHTML = `${d}`

const mes = document.getElementById('mes');
let m = data.getMonth();
m = m == 0 ? 'Janeiro' : m;
m = m == 1 ? 'Fevereiro' : m;
m = m == 2 ? 'Março' : m;
m = m == 3 ? 'Abril' : m;
m = m == 4 ? 'Maio' : m;
m = m == 5 ? 'Junho' : m;
m = m == 6 ? 'Julho' : m;
m = m == 7 ? 'Agosto' : m;
m = m == 8 ? 'Setembro' : m;
m = m == 9 ? 'Outubro' : m;
m = m == 10 ? 'Novembro' : m;
m = m == 11 ? 'Dezembro' : m;
let ano = data.getFullYear();
mes.innerHTML = `de ${m} de ${ano}`;

