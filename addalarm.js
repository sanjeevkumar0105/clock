
let alarmhour = document.getElementById('alarmhour')
let alarmmin = document.getElementById('alarmmin')
let am = document.getElementById('am')

const finalhour = document.getElementById('finalhour')
const finalmin = document.getElementById('finalmin')
const finalampm = document.getElementById('finalampm')

const hourfinal = document.getElementById('hourfinal')
const minfinal = document.getElementById('minfinal')
const ampmfinal = document.getElementById('ampmfinal')

const round = document.getElementById('round')
const audio = document.getElementById('audio')

const Finally = document.getElementById('Finally')


audio.src = "./Vaseegara.mp3"


let rounded = false
let sethour
let setmin
let ampm


let houralarm = [1,2,3,4,5,6,7,8,9,10,11,12]

let minalarm = [
  0,1,2,3,4,5,6,7,8,9,
  10,11,12,13,14,15,16,17,18,19,
  20,21,22,23,24,25,26,27,28,29,
  30,31,32,33,34,35,36,37,38,39,
  40,41,42,43,44,45,46,47,48,49,
  50,51,52,53,54,55,56,57,58,59
]

let amam = ["AM", "PM"]

console.log(Finally);

amam.forEach(val => {
  const p = document.createElement('p')
  p.innerHTML = val
  am.appendChild(p)
})

houralarm.forEach(val => {
  const p = document.createElement('p')
  p.innerHTML = val
  alarmhour.appendChild(p)
})


minalarm.forEach(val => {
  const p = document.createElement('p')
  p.innerHTML = val < 10 ? `0${val}` : val
  alarmmin.appendChild(p)
})

alarmhour.addEventListener('click', e => {
  sethour = e.target.innerHTML
  finalhour.innerHTML = sethour
})

alarmmin.addEventListener('click', e => {
  setmin = e.target.innerHTML
  finalmin.innerHTML = setmin
})

am.addEventListener('click', e => {
  ampm = e.target.innerHTML
  finalampm.innerHTML = ampm
})


round.addEventListener('click', () => {
  if (rounded) {
    round.style.transform = "translateX(0)"
    round.style.backgroundColor = "red"
    audio.pause()
    audio.currentTime = 0
  } else {
    round.style.transform = "translateX(30px)"
    round.style.backgroundColor = "green"
  }
  rounded = !rounded
})

function handle() {
  hourfinal.innerHTML = sethour
  minfinal.innerHTML = setmin
  ampmfinal.innerHTML = ampm

  localStorage.setItem("hour", sethour)
  localStorage.setItem("minute", setmin)
  localStorage.setItem("ampm", ampm)
}

if((localStorage.getItem("hour")) &&(localStorage.getItem("minute") && localStorage.getItem("ampm"))){
   let hour=localStorage.getItem('hour')
   let minute=localStorage.getItem('minute')
   let ampm=localStorage.getItem('ampm')
   hourfinal.innerHTML=hour
   minfinal.innerHTML=minute
   ampmfinal.innerHTML=ampm
   const final=[hour,minute,ampm]
   const result=final.map((val)=>{
    return `<div>
         <p>{${val}</p>
     </div>`
     document.getElementById('finally').innerHTML=result
   })
}


function checkAlarm() {
  let date = new Date()
  let hour = date.getHours()
  let min = date.getMinutes()
  let pmam = hour >= 12 ? "PM" : "AM"

  hour = hour % 12 || 12
  min = min < 10 ? `0${min}` : min

  // show CURRENT time
//   hourfinal.innerHTML = hour
//   minfinal.innerHTML = min
//   ampmfinal.innerHTML = pmam

  // check alarm
 if (
  Number(hour) >= Number(finalhour.innerHTML) &&
  Number(min) >= Number(finalmin.innerHTML) &&
  pmam === finalampm.innerHTML &&   Number(min) <= Number(finalmin.innerHTML)+2 &&
  rounded
) {
  if (audio.paused) {
    audio.play()
  }

} else if (
  Number(hour) === Number(finalhour.innerHTML) &&
  Number(min) === Number(finalmin.innerHTML) + 2 &&
  pmam === finalampm.innerHTML &&
  rounded
) {
   if(audio.paused){
       audio.play()
  }

} else {
  audio.pause()
  audio.currentTime = 0
}

}


setInterval(checkAlarm, 1000)

// console.log(Finally.appendChild(p));