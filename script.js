let arr = [
    {
        name: "Chennai Super Kings",
        short: "CSK",
        primary: "yellow",
        secondary: "blue",
        captain: "MS Dhoni",
        Trophy: 5
    },
    {
        name: "Delhi Capitals",
        short: "DC",
        primary: "Blue",
        secondary: "red",
        captain: "KL Rahul",
        Trophy: 0
    },
    {
        name: "Gujrat Titans",
        short: "GT",
        primary: "#0e55c8",
        secondary: "yellow",
        captain: "Shubman Gill",
        Trophy: 1
    },
    {
        name: "Kolkata Knight Riders",
        short: "KKR",
        primary: "purple",
        secondary: "gold",
        captain: "Ajinkya Rahane",
        Trophy: 3
    },
    {
        name: "Lucknow Super Giants",
        short: "LSG",
        primary: "#243c95",
        secondary: "crimson",
        captain: "Rishabh Pant",
        Trophy: 0
    },
    {
        name: "Mumbai Indians",
        short: "MI",
        primary: "blue",
        secondary: "gold",
        captain: "Rohit Sharma",
        Trophy: 5
    },
    {
        name: "Punjab Kings",
        short: "PBKS",
        primary: "red",
        secondary: "grey",
        captain: "Shreyas Iyar",
        Trophy: 0
    },
    {
        name: "Rajasthan Royals",
        short: "RR",
        primary: "Pink",
        secondary: "blue",
        captain: "Shubham Dubey",
        Trophy: 1
    },
    {
        name: "Royal Challangers Bangaluru",
        short: "RCB",
        primary: "red",
        secondary: "blue",
        captain: "Rajat Patidar",
        Trophy: 1
    },
    {
        name: "Sunrisers Hyderabad",
        short: "SRH",
        primary: "orange",
        secondary: "#132440",
        captain: "Ishan Kishan",
        Trophy: 1
    }
];

let fullname = document.querySelector('#fullname');
let s = document.querySelector('#short');
let cap = document.querySelector('#captain');
let win = document.querySelector('#trophy p');
let btn = document.querySelector('button');
let body = document.querySelector('body');



btn.addEventListener('click', function(){
    let team = arr[Math.floor(Math.random()*arr.length)];
    fullname.innerHTML = team.name;
    s.innerHTML = team.short;
    cap.innerHTML = team.captain;
    win.innerHTML = team.Trophy;
    body.style.backgroundColor = team.primary;
    short.style.backgroundColor = team.secondary;
})
