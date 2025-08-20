let audio = document.querySelector("audio");
let sourceAttr = document.getElementById("audioTrack")
function prevMusic() {
  console.log("prev");
  
}
function playMusic() {
  audio.play()
  
}
function stopMusic(){
  audio.load();
  audio.pause()
  
}
const playlist = [
  {
          title: "Midnight City",
          artist: "M83",
          src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        },
        {
          title: "Digital Love",
          artist: "Daft Punk",
          src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        },
        {
          title: "Sunflower",
          artist: "Post Malone & Swae Lee",
          src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        },
      ];
      let headOne = document.querySelector("h1");
      let headThree = document.querySelector("h3");
      let song = 0
      function nextMusic() {
        console.log("next");
        sourceAttr.setAttribute("src", playlist[song].src);
        console.log( sourceAttr.setAttribute("src", playlist[song].src));
        console.log(song++);
        console.log(playlist.length -1);
        
        song++
      }
      // if (song == ) {
        
      // }
      // let first = playlist[0];
      // let second = playlist[1];
// let third = playlist[2]
// for (let i = 0; i < playlist.length; i++) {
  // console.log(playlist[i].title);
  headOne.textContent = playlist[0].title
  headThree.textContent = playlist[0].artist
// }

// console.log(second.title);

// playlist.map((v, i) => {
    
    
// })
