document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Music Toggle Functionality ---
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    const icon = musicBtn.querySelector('i');
    let isPlaying = false;

    // Set gentle volume
    bgMusic.volume = 0.4;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            icon.classList.remove('fa-music');
            icon.classList.add('fa-volume-mute');
        } else {
            // Attempt to play (browsers usually allow this on direct user click)
            bgMusic.play().then(() => {
                icon.classList.remove('fa-volume-mute');
                icon.classList.add('fa-music');
            }).catch(error => {
                console.log("Audio play failed:", error);
            });
        }
        isPlaying = !isPlaying;
    });

    // --- 2. Heartfelt Typing Effect ---
    const textToType = "I want to start by acknowledging my mistake and taking full responsibility for what happened. I deeply regret my actions and my words. I know I didn't handle things the way I should have, and I'm genuinely sorry for making you feel hurt or unvalued.";
    const typingContainer = document.getElementById('typing-text');
    let i = 0;
    let isTypingStarted = false;

    // Create and append the blinking cursor
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.innerHTML = '|';
    typingContainer.appendChild(cursor);

    function typeWriter() {
        if (i < textToType.length) {
            // Insert the next character right before the cursor span
            const textNode = document.createTextNode(textToType.charAt(i));
            typingContainer.insertBefore(textNode, cursor);
            i++;
            // Randomize typing speed to make it feel human and real (30ms - 80ms)
            const speed = Math.random() * 50 + 30; 
            setTimeout(typeWriter, speed);
        } else {
            // Stop cursor blinking after a few seconds when finished
            setTimeout(() => {
                cursor.style.display = 'none';
            }, 3000);
        }
    }

    // --- 3. Scroll Animations (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.2, // Trigger when 20% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                
                // Trigger typing effect only when the apology section comes into view
                if(entry.target.classList.contains('apology-msg') && !isTypingStarted) {
                    isTypingStarted = true;
                    // A subtle delay so the user registers the card first
                    setTimeout(typeWriter, 600);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // --- 4. Floating Emoji Background Generator ---
    const emojis = ['💔', '😔', '🥺', '❤️', '✨', '☁️', '🌸', '🩹'];
    const emojisContainer = document.querySelector('.floating-emojis');
    
    function createEmoji() {
        const emojiEl = document.createElement('div');
        emojiEl.classList.add('floating-emoji');
        
        // Pick a random emoji from the array
        emojiEl.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Randomize starting position (X-axis)
        emojiEl.style.left = Math.random() * 100 + 'vw';
        
        // Randomize animation duration to create variation (15s to 25s)
        emojiEl.style.animationDuration = Math.random() * 10 + 15 + 's'; 
        
        // Randomize size (15px to 30px)
        emojiEl.style.fontSize = Math.random() * 15 + 15 + 'px'; 
        
        // Add some slight horizontal drift using margins or transform later (optional)
        emojisContainer.appendChild(emojiEl);
        
        // Remove the emoji after its float animation completes to conserve DOM memory
        setTimeout(() => {
            emojiEl.remove();
        }, 26000); 
    }

    // Generate continuously every 2.5 seconds
    setInterval(createEmoji, 2500);
    
    // Spawn initial batch so the screen isn't empty on load
    for(let j = 0; j < 8; j++) {
        setTimeout(createEmoji, Math.random() * 2000);
    }
    // --- 6. Video Modal Logic ---
    const videoModal = document.getElementById('video-modal');
    const openVideoBtn = document.getElementById('open-video-btn');
    const closeVideoBtn = document.getElementById('close-video-btn');
    const apologyVideo = document.getElementById('apology-video');

    if (openVideoBtn && videoModal && closeVideoBtn && apologyVideo) {
        openVideoBtn.addEventListener('click', () => {
            videoModal.style.display = 'flex';
            // Slight delay to allow display flow to set before opacity transition
            setTimeout(() => videoModal.classList.add('active'), 10);
            
            // Auto pause background music if it's playing
            if (isPlaying) {
                bgMusic.pause();
                icon.classList.remove('fa-music');
                icon.classList.add('fa-volume-mute');
                isPlaying = false;
            }
        });

        const closeVideo = () => {
            videoModal.classList.remove('active');
            apologyVideo.pause();
            // Optional: reset video to beginning
            // apologyVideo.currentTime = 0; 
            
            setTimeout(() => {
                videoModal.style.display = 'none';
            }, 400); // Matches transition duration
        };

        closeVideoBtn.addEventListener('click', closeVideo);

        // Close on clicking outside the modal content
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideo();
            }
        });
    }

});

// --- 5. "Forgive Me" Button Heart Burst Animation ---
window.triggerHearts = function() {
    alert("Thank you. That means the absolute world to me. ❤️");
    
    // A quick burst of extra hearts upon clicking forgive
    const emojisContainer = document.querySelector('.floating-emojis');
    for(let i=0; i<20; i++){
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-emoji');
            heart.innerText = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 5 + 5 + 's'; // Fast float
            heart.style.fontSize = Math.random() * 20 + 20 + 'px'; 
            emojisContainer.appendChild(heart);
            setTimeout(() => heart.remove(), 10000);
        }, i * 100);
    }
};
