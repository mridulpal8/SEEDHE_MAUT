// ==========================================================================
// TBSM4L — SEEDHE MAUT MUSIC PLAYER JAVASCRIPT
// Features: Full Playback, Live Synchronized Lyrics, Search, Shuffle/Repeat,
//           MediaSession API, Keyboard Shortcuts, Equalizer Sync
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const audioPlayer = document.getElementById('audioPlayer');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playIcon = document.getElementById('playIcon');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const shuffleBtn = document.getElementById('shuffleBtn');
    const repeatBtn = document.getElementById('repeatBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeIcon = document.getElementById('volumeIcon');
    const muteBtn = document.getElementById('muteBtn');
    const progressBar = document.getElementById('progressBar');
    const progress = document.getElementById('progress');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const trackTitle = document.getElementById('trackTitle');
    const trackArtist = document.getElementById('trackArtist');
    const albumBadge = document.getElementById('albumBadge');
    const albumArt = document.getElementById('albumArt');
    const playlistEl = document.getElementById('playlist');
    const albumListEl = document.getElementById('albumList');
    const currentAlbumTitle = document.getElementById('currentAlbumTitle');
    const queueCount = document.getElementById('queueCount');
    const listenerCountEl = document.getElementById('listenerCount');
    const playerStage = document.querySelector('.player-stage');
    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');

    // View Switch & Lyrics Elements
    const tabArt = document.getElementById('tabArt');
    const tabLyrics = document.getElementById('tabLyrics');
    const stageViewArt = document.getElementById('stageViewArt');
    const stageViewLyrics = document.getElementById('stageViewLyrics');
    const lyricsBox = document.getElementById('lyricsBox');
    const lyricsToggleQuick = document.getElementById('lyricsToggleQuick');

    // Shortcuts Modal
    const shortcutsBtn = document.getElementById('shortcutsBtn');
    const shortcutsModal = document.getElementById('shortcutsModal');
    const closeShortcutsBtn = document.getElementById('closeShortcutsBtn');

    // State Variables
    let isPlaying = false;
    let currentTrackIndex = 0;
    let currentAlbum = 'All';
    let searchQuery = '';
    let isShuffle = false;
    let repeatMode = 0; // 0: Off, 1: Repeat All, 2: Repeat One
    let isMuted = false;
    let previousVolume = 0.75;
    let filteredPlaylist = [];
    let currentLyrics = [];
    let activeLyricIndex = -1;
    let shuffledIndices = [];

    // Complete Seedhe Maut Discography Tracklist
    const playlist = [
        { title: "Nanchaku", artist: "Seedhe Maut ft. MC Stan", album: "N", url: "audio/nanchaku.mp3", art: "images/n.png" },
        { title: "Hola Amigo", artist: "Kr$na ft. Seedhe Maut & Umair", album: "Single", url: "audio/hola-amigo.mp3", art: "images/hola-amigo-art.png" },
        { title: "Kodak", artist: "King ft. Seedhe Maut", album: "Monopoly Moves", url: "audio/kodak.mp3", art: "images/kodak-art.png" },
        { title: "Maina", artist: "Seedhe Maut", album: "Nayaab", url: "audio/maina.mp3", art: "images/maina-art.png" },
        { title: "Tour Shit", artist: "Seedhe Maut", album: "Single", url: "audio/tour_shit.mp3", art: "images/tour_shit-art.png" },
        { title: "TT", artist: "Seedhe Maut", album: "Single", url: "audio/tt.mp3", art: "images/tt-art.png" },
        { title: "Shutdown", artist: "Seedhe Maut", album: "Single", url: "audio/shutdown.mp3", art: "images/shutdown-art.png" },
        { title: "Kaanch Ke Ghar", artist: "Seedhe Maut", album: "Single", url: "audio/kaanch_ke_ghar.mp3", art: "images/kaanch_ke_ghar-art.png" },
        { title: "Bure Din", artist: "Seedhe Maut ft. Mick Jenkins", album: "Single", url: "audio/bure_din.mp3", art: "images/bure_din-art.png" },
        { title: "Nalla Freestyle", artist: "Seedhe Maut & DJ SA", album: "Single", url: "audio/nfs.mp3", art: "images/nfs-art.png" },
        { title: "Bajenge", artist: "Seedhe Maut ft. Baadshah", album: "Single", url: "audio/bajenge.mp3", art: "images/bajenge-art.png" },
        { title: "Akatsuki", artist: "Seedhe Maut ft. Raga", album: "Lunch Break", url: "audio/akatsuki.mp3", art: "images/lunch-break.png" },
        { title: "Asal G", artist: "Seedhe Maut ft. Faris Shafi & Talal Qureshi", album: "Lunch Break", url: "audio/asal-g.mp3", art: "images/lunch-break.png" },
        { title: "Focus Sedated", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/focus-sedated.mp3", art: "images/lunch-break.png" },
        { title: "I don't miss that life", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/idmtl.mp3", art: "images/lunch-break.png" },
        { title: "Joint in the booth", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/jitb.mp3", art: "images/lunch-break.png" },
        { title: "Khatta flow", artist: "Seedhe Maut ft. KR$NA", album: "Lunch Break", url: "audio/khatta-flow.mp3", art: "images/lunch-break.png" },
        { title: "Kavi", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/kavi.mp3", art: "images/lunch-break.png" },
        { title: "Kavi kehna chahte hain...", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/kkch.mp3", art: "images/lunch-break.png" },
        { title: "Lunch break", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/lunchbreak.mp3", art: "images/lunch-break.png" },
        { title: "Naam Kaam Seher", artist: "Seedhe Maut ft. Qaab & Rebel", album: "Lunch Break", url: "audio/namkamseher.mp3", art: "images/lunch-break.png" },
        { title: "Pain", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/pain.mp3", art: "images/lunch-break.png" },
        { title: "Swah!", artist: "Seedhe Maut ft. Baadshah", album: "Lunch Break", url: "audio/swah.mp3", art: "images/lunch-break.png" },
        { title: "W", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/w.mp3", art: "images/lunch-break.png" },
        { title: "Khush Nahi", artist: "Seedhe Maut", album: "Shakti", url: "audio/khushnahi.mp3", art: "images/shakti-art.webp" },
        { title: "Soyi Nahi", artist: "Seedhe Maut", album: "Shakti", url: "audio/soyinahi.mp3", art: "images/shakti-art.webp" },
        { title: "Naksha", artist: "Seedhe Maut", album: "Shakti", url: "audio/naksha.mp3", art: "images/shakti-art.webp" },
        { title: "Raat ki rani", artist: "Seedhe Maut", album: "Shakti", url: "audio/rkr.mp3", art: "images/shakti-art.webp" },
        { title: "Shaktimaan", artist: "Seedhe Maut", album: "Shakti", url: "audio/shaktimaan.mp3", art: "images/shakti-art.webp" },
        { title: "101", artist: "Seedhe Maut", album: "Single", url: "audio/101.mp3", art: "images/101.png" },
        { title: "Teen dost", artist: "Seedhe Maut & Sez on the beat", album: "Nayaab", url: "audio/3dost.mp3", art: "images/nayaab.png" },
        { title: "Chidiya udd", artist: "Seedhe Maut & Sez on the beat", album: "Nayaab", url: "audio/chidiya.mp3", art: "images/nayaab.png" },
        { title: "Do guna", artist: "Seedhe Maut", album: "Single", url: "audio/doguna.mp3", art: "images/doguna.png" },
        { title: "11k", artist: "Seedhe Maut", album: "Lunch Break", url: "audio/11k.mp3", art: "images/lunch-break.png" },
        { title: "Gandi Aulaad", artist: "Seedhe Maut & Sez on the beat", album: "Nayaab", url: "audio/ga.mp3", art: "images/nayaab.png" },
        { title: "Roshni", artist: "Sickflip, Ritviz, Seedhe maut", album: "Nayaab", url: "audio/roshni.mp3", art: "images/roshni.png" },
        { title: "Shayaar", artist: "Bharat chauhan & Seedhe maut", album: "Single", url: "audio/shaayar.mp3", art: "images/shayaar.png" },
        { title: "Namastute", artist: "Seedhe Maut", album: "N", url: "audio/namastute.mp3", art: "images/n.png" }
    ];

    // ==========================================================================
    // Albums List Rendering
    // ==========================================================================
    function getAlbumCounts() {
        const counts = { 'All': playlist.length };
        playlist.forEach(t => {
            counts[t.album] = (counts[t.album] || 0) + 1;
        });
        return counts;
    }

    function renderAlbumList() {
        const albumCounts = getAlbumCounts();
        const albums = ['All', ...new Set(playlist.map(t => t.album))];
        albumListEl.innerHTML = '';

        albums.forEach(album => {
            const li = document.createElement('li');
            li.className = album === currentAlbum ? 'active' : '';
            li.innerHTML = `
                <span>${album}</span>
                <span class="album-track-count">${albumCounts[album] || 0}</span>
            `;
            li.addEventListener('click', () => {
                currentAlbum = album;
                document.querySelectorAll('.album-list li').forEach(item => item.classList.remove('active'));
                li.classList.add('active');
                filterAndRenderPlaylist();
            });
            albumListEl.appendChild(li);
        });
    }

    // ==========================================================================
    // Playlist Filter & Rendering
    // ==========================================================================
    function filterAndRenderPlaylist() {
        filteredPlaylist = playlist.filter(track => {
            const matchesAlbum = (currentAlbum === 'All') || (track.album === currentAlbum);
            const matchesSearch = !searchQuery || 
                track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                track.album.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesAlbum && matchesSearch;
        });

        currentAlbumTitle.textContent = searchQuery ? `Search Results` : (currentAlbum === 'All' ? 'All Tracks' : currentAlbum);
        queueCount.textContent = `${filteredPlaylist.length} songs`;
        playlistEl.innerHTML = '';

        if (filteredPlaylist.length === 0) {
            playlistEl.innerHTML = `<li style="padding: 20px; text-align: center; color: var(--text-muted);">No tracks found for "${searchQuery}"</li>`;
            return;
        }

        filteredPlaylist.forEach((track, index) => {
            const isCurrent = (index === currentTrackIndex);
            const li = document.createElement('li');
            li.className = isCurrent ? 'active' : '';

            li.innerHTML = `
                <span class="track-order-icon">${isCurrent && isPlaying ? '<i class="fas fa-volume-high"></i>' : (index + 1)}</span>
                <img src="${track.art}" alt="${track.title}" class="track-mini-art" onerror="this.src='images/seedhe-maut-logo.png'">
                <div class="track-detail-col">
                    <p class="song-title">${track.title}</p>
                    <p class="song-artist">${track.artist}</p>
                </div>
                <span class="track-duration-pill">${track.album}</span>
            `;

            li.addEventListener('click', () => {
                loadAndPlay(index);
            });

            playlistEl.appendChild(li);
        });

        generateShuffleIndices();
    }

    // ==========================================================================
    // Shuffle Logic
    // ==========================================================================
    function generateShuffleIndices() {
        shuffledIndices = Array.from({ length: filteredPlaylist.length }, (_, i) => i);
        for (let i = shuffledIndices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledIndices[i], shuffledIndices[j]] = [shuffledIndices[j], shuffledIndices[i]];
        }
    }

    // ==========================================================================
    // Lyrics Handling
    // ==========================================================================
    function loadLyricsForCurrentTrack(track) {
        if (typeof getLyricsForTrack === 'function') {
            currentLyrics = getLyricsForTrack(track.title, track.artist, track.album);
        } else {
            currentLyrics = [
                { time: 0, text: `♪ ${track.title} — ${track.artist} ♪` },
                { time: 5, text: "TBSM 4 LIFE" }
            ];
        }
        renderLyrics();
    }

    function renderLyrics() {
        lyricsBox.innerHTML = '';
        activeLyricIndex = -1;

        currentLyrics.forEach((line, index) => {
            const p = document.createElement('p');
            p.className = 'lyric-line';
            p.dataset.index = index;
            p.dataset.time = line.time;
            p.textContent = line.text;

            // Click to jump / seek directly
            p.addEventListener('click', () => {
                audioPlayer.currentTime = line.time;
                if (!isPlaying) playTrack();
            });

            lyricsBox.appendChild(p);
        });
    }

    function syncLyrics(currentTime) {
        if (!currentLyrics || currentLyrics.length === 0) return;

        let activeIdx = -1;
        for (let i = 0; i < currentLyrics.length; i++) {
            if (currentTime >= currentLyrics[i].time) {
                activeIdx = i;
            } else {
                break;
            }
        }

        if (activeIdx !== activeLyricIndex) {
            activeLyricIndex = activeIdx;
            const lines = lyricsBox.querySelectorAll('.lyric-line');
            lines.forEach((l, idx) => {
                if (idx === activeLyricIndex) {
                    l.classList.add('active');
                    // Smooth auto scroll to keep active lyric in center
                    l.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    l.classList.remove('active');
                }
            });
        }
    }

    // ==========================================================================
    // Track Loading & Playback Controls
    // ==========================================================================
    function loadTrack(index) {
        if (filteredPlaylist.length === 0) return;

        currentTrackIndex = (index < 0) 
            ? filteredPlaylist.length - 1 
            : (index >= filteredPlaylist.length) ? 0 : index;

        const track = filteredPlaylist[currentTrackIndex];
        audioPlayer.src = track.url;
        trackTitle.textContent = track.title;
        trackArtist.textContent = track.artist;
        albumBadge.textContent = track.album;
        albumArt.src = track.art;

        progress.style.width = '0%';
        currentTimeEl.textContent = '0:00';

        loadLyricsForCurrentTrack(track);
        updateActiveTrackInList();
        updateMediaSession(track);
    }

    function playTrack() {
        audioPlayer.play().then(() => {
            isPlaying = true;
            playIcon.className = 'fas fa-pause';
            playerStage.classList.add('is-playing');
            updateActiveTrackInList();
        }).catch(err => {
            console.error('Audio play error:', err);
        });
    }

    function pauseTrack() {
        audioPlayer.pause();
        isPlaying = false;
        playIcon.className = 'fas fa-play';
        playerStage.classList.remove('is-playing');
        updateActiveTrackInList();
    }

    function togglePlay() {
        if (isPlaying) {
            pauseTrack();
        } else {
            playTrack();
        }
    }

    function loadAndPlay(index) {
        loadTrack(index);
        playTrack();
    }

    function nextTrack() {
        if (filteredPlaylist.length === 0) return;

        if (isShuffle) {
            const currentPos = shuffledIndices.indexOf(currentTrackIndex);
            const nextPos = (currentPos + 1) % shuffledIndices.length;
            loadAndPlay(shuffledIndices[nextPos]);
        } else {
            loadAndPlay(currentTrackIndex + 1);
        }
    }

    function prevTrack() {
        // If track played for more than 3 seconds, restart it
        if (audioPlayer.currentTime > 3) {
            audioPlayer.currentTime = 0;
            return;
        }

        if (isShuffle) {
            const currentPos = shuffledIndices.indexOf(currentTrackIndex);
            const prevPos = (currentPos - 1 + shuffledIndices.length) % shuffledIndices.length;
            loadAndPlay(shuffledIndices[prevPos]);
        } else {
            loadAndPlay(currentTrackIndex - 1);
        }
    }

    function updateActiveTrackInList() {
        const items = playlistEl.querySelectorAll('li');
        items.forEach((item, idx) => {
            const iconEl = item.querySelector('.track-order-icon');
            if (idx === currentTrackIndex) {
                item.classList.add('active');
                if (iconEl) {
                    iconEl.innerHTML = isPlaying ? '<i class="fas fa-volume-high"></i>' : (idx + 1);
                }
            } else {
                item.classList.remove('active');
                if (iconEl) {
                    iconEl.textContent = (idx + 1);
                }
            }
        });
    }

    // ==========================================================================
    // MediaSession API Integration (Lockscreen & Mobile OS controls)
    // ==========================================================================
    function updateMediaSession(track) {
        if ('mediaSession' in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: track.title,
                artist: track.artist,
                album: track.album,
                artwork: [
                    { src: track.art, sizes: '512x512', type: 'image/png' }
                ]
            });

            navigator.mediaSession.setActionHandler('play', playTrack);
            navigator.mediaSession.setActionHandler('pause', pauseTrack);
            navigator.mediaSession.setActionHandler('previoustrack', prevTrack);
            navigator.mediaSession.setActionHandler('nexttrack', nextTrack);
            navigator.mediaSession.setActionHandler('seekto', (details) => {
                if (details.seekTime && !isNaN(audioPlayer.duration)) {
                    audioPlayer.currentTime = details.seekTime;
                }
            });
        }
    }

    // ==========================================================================
    // Scrubber & Time Display
    // ==========================================================================
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const clickPos = (e.clientX - rect.left) / rect.width;
        if (!isNaN(audioPlayer.duration)) {
            audioPlayer.currentTime = clickPos * audioPlayer.duration;
        }
    });

    audioPlayer.addEventListener('timeupdate', () => {
        const { currentTime, duration } = audioPlayer;
        if (!isNaN(duration) && duration > 0) {
            progress.style.width = `${(currentTime / duration) * 100}%`;
            currentTimeEl.textContent = formatTime(currentTime);
            totalTimeEl.textContent = formatTime(duration);
        }
        syncLyrics(currentTime);
    });

    audioPlayer.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audioPlayer.duration);
    });

    audioPlayer.addEventListener('ended', () => {
        if (repeatMode === 2) {
            // Repeat One
            audioPlayer.currentTime = 0;
            playTrack();
        } else if (repeatMode === 1 || currentTrackIndex < filteredPlaylist.length - 1 || isShuffle) {
            nextTrack();
        } else {
            pauseTrack();
        }
    });

    audioPlayer.addEventListener('error', () => {
        console.error('Track loading error on:', audioPlayer.src);
        trackTitle.textContent = 'Audio loading error';
    });

    // ==========================================================================
    // Volume & Mute Controls
    // ==========================================================================
    function updateVolumeIcon(vol) {
        if (vol === 0 || isMuted) {
            volumeIcon.className = 'fas fa-volume-xmark';
        } else if (vol < 0.5) {
            volumeIcon.className = 'fas fa-volume-low';
        } else {
            volumeIcon.className = 'fas fa-volume-high';
        }
    }

    volumeSlider.addEventListener('input', () => {
        const vol = volumeSlider.value / 100;
        audioPlayer.volume = vol;
        isMuted = (vol === 0);
        updateVolumeIcon(vol);
    });

    muteBtn.addEventListener('click', () => {
        if (isMuted) {
            isMuted = false;
            audioPlayer.volume = previousVolume;
            volumeSlider.value = previousVolume * 100;
        } else {
            previousVolume = audioPlayer.volume || 0.75;
            isMuted = true;
            audioPlayer.volume = 0;
            volumeSlider.value = 0;
        }
        updateVolumeIcon(audioPlayer.volume);
    });

    // ==========================================================================
    // Shuffle & Repeat Modes
    // ==========================================================================
    shuffleBtn.addEventListener('click', () => {
        isShuffle = !isShuffle;
        shuffleBtn.classList.toggle('active', isShuffle);
        if (isShuffle) {
            generateShuffleIndices();
        }
    });

    repeatBtn.addEventListener('click', () => {
        // Cycle repeat mode: 0 (Off) -> 1 (Repeat All) -> 2 (Repeat One) -> 0
        repeatMode = (repeatMode + 1) % 3;
        if (repeatMode === 0) {
            repeatBtn.classList.remove('active');
            repeatBtn.innerHTML = '<i class="fas fa-repeat"></i>';
            repeatBtn.title = 'Repeat Off';
        } else if (repeatMode === 1) {
            repeatBtn.classList.add('active');
            repeatBtn.innerHTML = '<i class="fas fa-repeat"></i>';
            repeatBtn.title = 'Repeat All';
        } else if (repeatMode === 2) {
            repeatBtn.classList.add('active');
            repeatBtn.innerHTML = '<i class="fas fa-repeat" style="position:relative;"></i><span style="font-size:9px; position:absolute; top:2px; right:4px; font-weight:bold;">1</span>';
            repeatBtn.title = 'Repeat One';
        }
    });

    // ==========================================================================
    // View Switch (Cover Art vs Live Lyrics)
    // ==========================================================================
    function setView(view) {
        if (view === 'art') {
            tabArt.classList.add('active');
            tabLyrics.classList.remove('active');
            lyricsToggleQuick.classList.remove('active');
            stageViewArt.style.display = 'flex';
            stageViewLyrics.style.display = 'none';
        } else {
            tabArt.classList.remove('active');
            tabLyrics.classList.add('active');
            lyricsToggleQuick.classList.add('active');
            stageViewArt.style.display = 'none';
            stageViewLyrics.style.display = 'flex';
            if (activeLyricIndex !== -1) {
                const activeEl = lyricsBox.querySelector('.lyric-line.active');
                if (activeEl) activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }

    tabArt.addEventListener('click', () => setView('art'));
    tabLyrics.addEventListener('click', () => setView('lyrics'));
    lyricsToggleQuick.addEventListener('click', () => {
        const isCurrentlyLyrics = (stageViewLyrics.style.display !== 'none');
        setView(isCurrentlyLyrics ? 'art' : 'lyrics');
    });

    // ==========================================================================
    // Search Functionality
    // ==========================================================================
    searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim();
        clearSearch.style.display = searchQuery ? 'block' : 'none';
        filterAndRenderPlaylist();
    });

    clearSearch.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearch.style.display = 'none';
        filterAndRenderPlaylist();
    });

    // ==========================================================================
    // Keyboard Shortcuts
    // ==========================================================================
    document.addEventListener('keydown', (e) => {
        // Ignore shortcuts if user is typing in search input
        if (e.target === searchInput) return;

        switch (e.code) {
            case 'Space':
                e.preventDefault();
                togglePlay();
                break;
            case 'KeyL':
                e.preventDefault();
                const isLyrics = (stageViewLyrics.style.display !== 'none');
                setView(isLyrics ? 'art' : 'lyrics');
                break;
            case 'KeyS':
                e.preventDefault();
                shuffleBtn.click();
                break;
            case 'KeyR':
                e.preventDefault();
                repeatBtn.click();
                break;
            case 'KeyM':
                e.preventDefault();
                muteBtn.click();
                break;
            case 'KeyN':
                e.preventDefault();
                nextTrack();
                break;
            case 'KeyP':
                e.preventDefault();
                prevTrack();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 5);
                break;
            case 'ArrowRight':
                e.preventDefault();
                audioPlayer.currentTime = Math.min(audioPlayer.duration || 0, audioPlayer.currentTime + 5);
                break;
            case 'ArrowUp':
                e.preventDefault();
                audioPlayer.volume = Math.min(1, audioPlayer.volume + 0.05);
                volumeSlider.value = audioPlayer.volume * 100;
                updateVolumeIcon(audioPlayer.volume);
                break;
            case 'ArrowDown':
                e.preventDefault();
                audioPlayer.volume = Math.max(0, audioPlayer.volume - 0.05);
                volumeSlider.value = audioPlayer.volume * 100;
                updateVolumeIcon(audioPlayer.volume);
                break;
        }
    });

    // Controls Event Listeners
    playPauseBtn.addEventListener('click', togglePlay);
    nextBtn.addEventListener('click', nextTrack);
    prevBtn.addEventListener('click', prevTrack);

    // Shortcuts Modal Handlers
    shortcutsBtn.addEventListener('click', () => shortcutsModal.classList.add('open'));
    closeShortcutsBtn.addEventListener('click', () => shortcutsModal.classList.remove('open'));
    shortcutsModal.addEventListener('click', (e) => {
        if (e.target === shortcutsModal) shortcutsModal.classList.remove('open');
    });

    // ==========================================================================
    // Live Listener Simulation
    // ==========================================================================
    let fakeListeners = 42;
    setInterval(() => {
        fakeListeners += Math.floor(Math.random() * 3) - 1;
        fakeListeners = Math.max(18, Math.min(120, fakeListeners));
        listenerCountEl.textContent = fakeListeners;
    }, 4500);

    // ==========================================================================
    // Mobile Bottom Navigation Handlers (Spotify Mobile UX)
    // ==========================================================================
    const mobBtnPlayer = document.getElementById('mobBtnPlayer');
    const mobBtnLyrics = document.getElementById('mobBtnLyrics');
    const mobBtnQueue = document.getElementById('mobBtnQueue');
    const mobBtnAlbums = document.getElementById('mobBtnAlbums');
    const panelAlbums = document.getElementById('panelAlbums');
    const panelQueue = document.getElementById('panelQueue');
    const closeQueueBtn = document.getElementById('closeQueueBtn');
    const closeAlbumsBtn = document.getElementById('closeAlbumsBtn');

    function setMobileActiveNav(activeBtn) {
        [mobBtnPlayer, mobBtnLyrics, mobBtnQueue, mobBtnAlbums].forEach(btn => {
            if (btn) btn.classList.remove('active');
        });
        if (activeBtn) activeBtn.classList.add('active');
    }

    function closeMobileDrawers() {
        if (panelAlbums) panelAlbums.classList.remove('mobile-active');
        if (panelQueue) panelQueue.classList.remove('mobile-active');
    }

    if (mobBtnPlayer) {
        mobBtnPlayer.addEventListener('click', () => {
            closeMobileDrawers();
            setView('art');
            setMobileActiveNav(mobBtnPlayer);
        });
    }

    if (mobBtnLyrics) {
        mobBtnLyrics.addEventListener('click', () => {
            closeMobileDrawers();
            setView('lyrics');
            setMobileActiveNav(mobBtnLyrics);
        });
    }

    if (mobBtnQueue) {
        mobBtnQueue.addEventListener('click', () => {
            if (panelAlbums) panelAlbums.classList.remove('mobile-active');
            if (panelQueue) panelQueue.classList.add('mobile-active');
            setMobileActiveNav(mobBtnQueue);
        });
    }

    if (mobBtnAlbums) {
        mobBtnAlbums.addEventListener('click', () => {
            if (panelQueue) panelQueue.classList.remove('mobile-active');
            if (panelAlbums) panelAlbums.classList.add('mobile-active');
            setMobileActiveNav(mobBtnAlbums);
        });
    }

    if (closeQueueBtn) {
        closeQueueBtn.addEventListener('click', () => {
            closeMobileDrawers();
            setMobileActiveNav(stageViewLyrics.style.display !== 'none' ? mobBtnLyrics : mobBtnPlayer);
        });
    }

    if (closeAlbumsBtn) {
        closeAlbumsBtn.addEventListener('click', () => {
            closeMobileDrawers();
            setMobileActiveNav(stageViewLyrics.style.display !== 'none' ? mobBtnLyrics : mobBtnPlayer);
        });
    }

    // When an album or track is selected on mobile, auto-close drawer to view player
    const origFilterAndRender = filterAndRenderPlaylist;
    playlistEl.addEventListener('click', (e) => {
        if (window.innerWidth <= 900 && e.target.closest('li')) {
            closeMobileDrawers();
            setMobileActiveNav(stageViewLyrics.style.display !== 'none' ? mobBtnLyrics : mobBtnPlayer);
        }
    });

    // ==========================================================================
    // Initialize Player
    // ==========================================================================
    audioPlayer.volume = 0.75;
    renderAlbumList();
    filterAndRenderPlaylist();
    loadTrack(0);
});
