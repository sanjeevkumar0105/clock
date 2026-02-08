let hour=document.getElementById('hour')
let min=document.getElementById('min')
let sec=document.getElementById('sec')
let ampm=document.getElementById('pmam')
let days=document.getElementById('days')
let month=document.getElementById('month')
let day=document.getElementById('day')
let alarmhour=document.getElementById('alarmhour')
let alarmmin=document.getElementById('alarmmin')
let am=document.getElementById('am')
const finalhour=document.getElementById('finalhour')
const finalmin=document.getElementById('finalmin')
const finalampm=document.getElementById('finalampm')
let sethour;
let setmin;
let ampm1;
const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];


const alarm=()=>{
   let date=new Date()
    let days3=date.getDate()
    // console.log(days3);
    let hour1=date.getHours().toString().padStart(2,'0')
    let min1=date.getMinutes().toString().padStart(2,'0')
    let sec1=date.getSeconds().toString().padStart(2,'0')
    let month1=date.getMonth()
    let days1=date.getDay()
    let fullmonths=months[month1]
    switch (days1) {
        case 0:
              days.innerHTML="Sun"
            break;
         case 1:
              days.innerHTML="Mon"
            break;
        case 2:
              days.innerHTML="Tue"
            break;
        case 3:
              days.innerHTML="Wed"
            break;
        case 4:
              days.innerHTML="Thu"
            break;
        case 5:
              days.innerHTML="Fri"
            break;
        case 6:
              days.innerHTML="Sat"
            break;   
     
        default:
            days.innerHTML="Not days"
            break;
    }

  
    // console.log(hour1);
    hour1>12 ?`${ampm.innerHTML="PM"}`:`${ampm.innerHTML="AM"}`
    hour1=hour1%12 || hour1
    hour.innerHTML=hour1.toString().padStart(2,'0')
    min.innerHTML=min1
    sec.innerHTML=sec1
    month.innerHTML=fullmonths.slice(0,3)
    day.innerHTML=days3
    
}

 alarm()
setInterval(alarm,1000)
// let houralarm=[1,2,3,4,5,6,7,8,9,10,11,12]
// let minalarm=[0,1,2,3,4,5,6,7,8,9,10
//     ,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30
//     ,31,32,33,34,35,36,37,38,39,40,
//     41,42,43,44,45,46,47,48,49,50,
//     51,52,53,54,55,56,57,58,59
// ]
// let amam=["AM","PM"]
// amam.forEach(val=>{
//     const p =document.createElement('p')
//     p.innerHTML=val
//     am.appendChild(p)
// })

// houralarm.forEach(val=>{
//     const p=document.createElement('p')
//     p.innerHTML=val
//     alarmhour.appendChild(p)
// })
// minalarm.forEach(val=>{
//     const p=document.createElement('p')
//     p.innerHTML=val < 10 ? `0${val}` : val
//     alarmmin.appendChild(p)
// })

// alarmhour.addEventListener('click',(e)=>{
//     console.log(e.target.innerHTML);
//     sethour=e.target.innerHTML
//     finalhour.innerHTML=sethour
// })
// alarmmin.addEventListener('click',(e)=>{
//     console.log(e.target.innerHTML);
//     setmin=e.target.innerHTML
//     finalmin.innerHTML=setmin
// })

// am.addEventListener('click',(e)=>{
//    ampm1=e.target.innerHTML
//    finalampm.innerHTML=ampm1
// })

// console.log(finalhour);
// console.log(sethour);



