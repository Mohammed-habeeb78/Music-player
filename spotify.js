console.log("welcome to spotify");

//initialise variables
var songIndex=0;
var audioElement=new Audio("C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/0.mp3");
var masterPlay=document.getElementById("masterPlay");
var progressBar=document.getElementById("progressBar");
var masterSongName=document.getElementById("masterSongName");

let songs=[
    {songName:"Haath Bandh",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/0.mp3",coverPath:"a.jpg"},
    {songName:"Wasted",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/1.mp3",coverPath:"b.jpg"},
    {songName:"Meherban",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/2.mp3",coverPath:"c.jpg"},
    {songName:"Out of time",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/3.mp3",coverPath:"d.jpg"},
    {songName:"Warcry",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/4.mp3",coverPath:"e.jpg"},
    {songName:"Munde busy",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/5.mp3",coverPath:"f.jpg"},
    {songName:"Kaun talha",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/6.mp3",coverPath:"g.jpg"},
    {songName:"Jhol",filePath:"C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/7.mp3",coverPath:"h.jpg"}
];

//event listening

masterPlay.addEventListener("click",()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    }
    else{
        audioElement.pause();
        masterPlay.classList.add('fa-circle-play');
        masterPlay.classList.remove('fa-circle-pause');
    }
});

//progressbar
audioElement.addEventListener("timeupdate",()=>{
    console.log("timeupdate");
    progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
    progressBar.value=progress;
});

progressBar.addEventListener("change",()=>{
        audioElement.currentTime=progressBar.value*audioElement.duration/100;
});

const makeAllPlay=()=>{
    Array.from(document.getElementsByClassName("a")).forEach((element) => {
        element.classList.add("fa-circle-play");
        element.classList.remove("fa-circle-pause");
});
} 
Array.from(document.getElementsByClassName("a")).forEach((element) => {
    element.addEventListener("click",(e)=>{
        makeAllPlay();
        index=parseInt(e.target.id);
        e.target.classList.remove("fa-circle-play");
        e.target.classList.add("fa-circle-pause");
        audioElement.src=`C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/${index}.mp3`;
        
        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');

    });
});

document.getElementById("next").addEventListener("click",()=>{
    if(songIndex>7){
        songIndex=0;
    }
    else{
        songIndex +=1;
    }
    audioElement.src=`C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/${songIndex}.mp3`;
    
    audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');

});

document.getElementById("previous").addEventListener("click",()=>{
    if(songIndex<=0){
        songIndex=0;
    }
    else{
        songIndex -=1;
    }
    audioElement.src=`C:/Users/Administrator/Desktop/Frontend/CSS/Clone websites/Spotify Clone/raps/${songIndex}.mp3`;
    
    audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');

});