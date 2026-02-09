function updateClock() {
    const now = new Date();
    
    // Get hours, minutes, and seconds
    let h = now.getHours().toString().padStart(2, '0');
    let m = now.getMinutes().toString().padStart(2, '0');
    let s = now.getSeconds().toString().padStart(2, '0');

    // Update the DOM
    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
    document.getElementById('seconds').innerText = s;
}

// Run the clock every 1 second
setInterval(updateClock, 1000);
updateClock(); // Initial call so it doesn't wait 1s to start

// Dark Mode Toggle
const btn = document.getElementById('theme-toggle');
btn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', targetTheme);
});