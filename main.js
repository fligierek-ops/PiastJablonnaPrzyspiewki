// Wyszukiwanie przyśpiewek
function filterSongs() {
    const input = document.getElementById('search').value.toLowerCase();
    const songs = document.querySelectorAll('.song');
    songs.forEach(song => {
        const text = song.querySelector('p').innerText.toLowerCase();
        song.style.display = text.includes(input) ? '' : 'none';
    });
}

// Jeden odtwarzacz naraz
const audios = document.querySelectorAll('audio');
audios.forEach(audio => {
    audio.addEventListener('play', () => {
        audios.forEach(a => {
            if (a !== audio) a.pause();
        });
    });
});