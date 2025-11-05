// Welcome message
function displayMessage() {
    // gentle non-blocking welcome using a modal-like alert
    alert("Welcome to Scenic Town! Explore the places below.");
}

document.getElementById("welcomeButton").addEventListener("click", displayMessage);

// Image modal (lightbox)
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');

function openModal(src, alt){
    modalImg.src = src;
    modalImg.alt = alt || '';
    modalCaption.textContent = alt || '';
    modal.setAttribute('aria-hidden','false');
}

function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modalImg.src = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });

// click images in gallery or places to open modal
document.querySelectorAll('.gallery img, .place img').forEach(img => {
    img.addEventListener('click', ()=> openModal(img.src, img.alt));
});

// Map controls: update the iframe src to show coordinates
const mapFrame = document.getElementById('mapFrame');

function setMap(lat, lon, zoom=13){
    // use google maps embed with a simple query (no api key required for embed)
    mapFrame.src = `https://www.google.com/maps?q=${lat},${lon}&z=${zoom}&output=embed`;
}

document.querySelectorAll('.locate').forEach(btn => {
    btn.addEventListener('click', ()=>{
        const lat = btn.dataset.lat;
        const lon = btn.dataset.lon;
        setMap(lat, lon, 14);
        // small highlight effect
        btn.textContent = 'Showing on map';
        setTimeout(()=> btn.textContent = 'Show on map', 2000);
    });
});