const songs=[
{
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
cover:"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
title:"Midnight Waves",
artist:"Artist A"
},
{
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
cover:"https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=600&q=80",
title:"Neon Dreams",
artist:"Artist B"
},
{
src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
cover:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
title:"Echo Lights",
artist:"Artist C"
}
];

const audio=document.getElementById("audio");
const playBtn=document.getElementById("playBtn");
const prevBtn=document.getElementById("prevBtn");
const nextBtn=document.getElementById("nextBtn");
const progress=document.getElementById("progress");
const volume=document.getElementById("volume");

const mainImg=document.getElementById("mainImg");
const mainTitle=document.getElementById("mainTitle");
const mainArtist=document.getElementById("mainArtist");

const prevImg=document.getElementById("prevImg");
const prevTitle=document.getElementById("prevTitle");
const prevArtist=document.getElementById("prevArtist");

const nextImg=document.getElementById("nextImg");
const nextTitle=document.getElementById("nextTitle");
const nextArtist=document.getElementById("nextArtist");

const background=document.getElementById("background");

let currentIndex=0;
let isPlaying=false;

function loadSong(index){
  const song=songs[index];
  audio.src=song.src;
  mainImg.src=song.cover;
  mainTitle.textContent=song.title;
  mainArtist.textContent=song.artist;
  background.style.backgroundImage=`url(${song.cover})`;
  updatePreview();
  audio.play();
}

function updatePreview(){
  const prevIndex=(currentIndex-1+songs.length)%songs.length;
  const nextIndex=(currentIndex+1)%songs.length;

  prevImg.src=songs[prevIndex].cover;
  prevTitle.textContent=songs[prevIndex].title;
  prevArtist.textContent=songs[prevIndex].artist;

  nextImg.src=songs[nextIndex].cover;
  nextTitle.textContent=songs[nextIndex].title;
  nextArtist.textContent=songs[nextIndex].artist;
}

playBtn.onclick=()=>{isPlaying?audio.pause():audio.play();};

audio.onplay=()=>{isPlaying=true;playBtn.innerHTML="❚❚";};
audio.onpause=()=>{isPlaying=false;playBtn.innerHTML="►";};

prevBtn.onclick=()=>{
  currentIndex=(currentIndex-1+songs.length)%songs.length;
  loadSong(currentIndex);
};

nextBtn.onclick=()=>{
  currentIndex=(currentIndex+1)%songs.length;
  loadSong(currentIndex);
};

audio.ontimeupdate=()=>{
  progress.value=(audio.currentTime/audio.duration)*100||0;
  progress.style.background=`linear-gradient(to right,#1db954 ${progress.value}%,#444 ${progress.value}%)`;
};

progress.oninput=()=>{
  audio.currentTime=(progress.value/100)*audio.duration;
};

volume.oninput=()=>{
  audio.volume=volume.value;
};

audio.onended=()=>{
  nextBtn.click();
};

loadSong(currentIndex);