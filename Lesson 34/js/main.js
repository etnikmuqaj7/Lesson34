function printName(){
    document.write("Etnik");
    document.write("<br>")
    setTimeout(function(){document.write("Etnik");}, 3000);
    document.write("Sali")
}

printName();

var colors = ['red', 'green', 'blue', 'orange']

function changeBgColor(){
    document.querySelector('body').style.background=
    color[Math.floor(Math.romdom()*color.length)];
}

var names = ['Etnik', 'Sali', 'Andi', 'Riad']

function changeNames(){
    document.querySelector('body').innerHTML=
    names[Math.floor(Math.romdom()*names.length)];
}

setInterval(changeBgColor,1000)
setInterval(changeNames,1000)