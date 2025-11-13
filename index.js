
    /*-------------About Page Liks opening new-----------------*/
    
    var tablinks= document.getElementsByClassName("tab-links")
    var tabcontents= document.getElementsByClassName("tab-contents")
    function opentab(tabname){
        for(tablink of tablinks){
            tablink.classList.remove("active-link");
        }

        for(tabcontent of tabcontents){
            tabcontent.classList.remove("active-tab");
        }

        event.currentTarget.classList.add("active-link");
        document.getElementById(tabname).classList.add("active-tab");
    }

    /*----------Navigation Bar--------------------*/
    const sidemenu = document.querySelector(".sidemenu");

    function openmenu() {
        if (window.innerWidth <= 768) { // Apply only for mobile screens
            sidemenu.style.right = "0";
        }
    }

    function closemenu() {
        if (window.innerWidth <= 768) { // Apply only for mobile screens
            sidemenu.style.right = "-200px";
        }
    }

// JavaScript adjustments
document.addEventListener("DOMContentLoaded", () => {
    const tablinks = document.getElementsByClassName("tab-links");
    const tabcontents = document.getElementsByClassName("tab-contents");

    function opentab(tabname) {
        for (let tablink of tablinks) {
            tablink.classList.remove("active-link");
        }

        for (let tabcontent of tabcontents) {
            tabcontent.classList.remove("active-tab");
        }

        event.currentTarget.classList.add("active-link");
        document.getElementById(tabname).classList.add("active-tab");
    }

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");

            // Allow external links
            if (!href.startsWith("#")) return;

            event.preventDefault();
            const sectionID = href.substring(1);
            const section = document.getElementById(sectionID);

            if (section) {
                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    });

});



/*----------Snake POinter---------------------------------------     */
    document.addEventListener('DOMContentLoaded', () => {
        const trailLength = 10; // Number of dots in the trail
        const trailContainer = document.getElementById('trail-container');
        const trailElements = [];
      
        // Create trail elements
        for (let i = 0; i < trailLength; i++) {
          const dot = document.createElement('div');
          dot.classList.add('trail');
          trailContainer.appendChild(dot);
          trailElements.push(dot);
        }
      
        // Track mouse movement
        const mousePositions = Array(trailLength).fill({ x: 0, y: 0 });
      
        document.addEventListener('mousemove', (event) => {
          const { clientX, clientY } = event;
      
          // Add the current mouse position to the front of the array
          mousePositions.unshift({ x: clientX, y: clientY });
          mousePositions.pop(); // Remove the last position to maintain trail length
      
          // Update the positions of the trail dots
          trailElements.forEach((dot, index) => {
            if (mousePositions[index]) {
              dot.style.transform = `translate(${mousePositions[index].x}px, ${mousePositions[index].y}px)`;
            }
          });
        });
      });
      

      /*----------------Audio  ------------------------  */

  // Get the audio player and play button
const audio = document.getElementById('audioPlayer');
const playButton = document.getElementById('playButton');

// Function to play audio and save state in localStorage
function playAudio() {
    audio.play().then(() => {
        // If the audio starts successfully, save the state
        localStorage.setItem('audioState', 'playing');
    }).catch((err) => {
        console.log("Error playing audio: ", err);
    });
}

// Check if audio is already playing in localStorage on page load
window.addEventListener('load', () => {
    if (localStorage.getItem('audioState') === 'playing') {
        // If audio was playing, attempt to play automatically (if the user has interacted before)
        audio.play().catch((err) => {
            console.log("Audio could not start automatically due to browser restrictions: ", err);
        });
    } else {
        // Otherwise, ensure it's paused
        audio.pause();
    }
});

// Event listener to play audio when the user clicks the play button
playButton.addEventListener('click', playAudio);

// Event listener for when the audio starts playing
audio.addEventListener('play', () => {
    localStorage.setItem('audioState', 'playing');  // Save the 'playing' state in localStorage
    console.log('Audio is playing');
});

// Event listener for when the audio is paused
audio.addEventListener('pause', () => {
    localStorage.setItem('audioState', 'paused');  // Save the 'paused' state in localStorage
    console.log('Audio is paused');
});

// Optional: Listen for the audio to finish and set it to paused
audio.addEventListener('ended', () => {
    console.log('Audio has finished playing');
    localStorage.setItem('audioState', 'paused');  // Set the state to 'paused' when the audio ends
});

// Hide play button if audio is already playing
if (localStorage.getItem('audioState') === 'playing') {
    playButton.style.display = 'none';
} else {
    playButton.style.display = 'block';
}








