/* Linux Apple Music Player — fast UI on top of the Apple Music API + MusicKit (audio only). */
(async function () {
  'use strict';
  const cfg = await window.lamp.init();
  document.body.classList.toggle('aurora', cfg.theme === 'aurora');
  document.body.classList.toggle('dock', cfg.layout !== 'classic');  // Dock is the default; tray → Layout: Classic
  // System theme: the accent colour chosen in Ubuntu (Settings → Appearance), live; Apple pink only as a fallback
  function setAccent(hex) {
    const r = document.documentElement.style;
    if (hex && /^#[0-9a-f]{6}$/i.test(hex)) {
      r.setProperty('--accent', hex);
      r.setProperty('--accent2', `color-mix(in srgb, ${hex} 62%, white)`);
    } else { r.removeProperty('--accent'); r.removeProperty('--accent2'); }
  }
  setAccent(cfg.accent);
  const PL = cfg.lang === 'pl';
  const S = PL ? {
    adv: 'Zaawansowane', advTitle: 'Wyszukiwanie zaawansowane', fArtist: 'Wykonawca', fAlbum: 'Album', fSong: 'Utwór', fGenre: 'Gatunek', fFrom: 'Rok od', fTo: 'Rok do',
    fShow: 'Pokaż', showAll: 'Utwory i albumy', showSongs: 'Utwory', showAlbums: 'Albumy', fLoved: 'Tylko Lubię to!', fAny: 'dowolny', fClear: 'Wyczyść', fGo: 'Szukaj',
    advCat: 'Apple Music szuka po tekście; rok i gatunek zawężają do 100 pierwszych trafień.', advNeed: 'Wpisz tekst albo wybierz filtr.', moreRows: (n) => `i ${n} więcej – zawęź filtry`,
    stats: 'Statystyki', p7: '7 dni', p30: '30 dni', pYear: 'Rok', pAll: 'Wszystko', stTime: 'czas słuchania', stPlays: 'odtworzeń', stSongs: 'różnych utworów', stArtists: 'wykonawców',
    stTopSongs: 'Najczęściej grane utwory', stTopArtists: 'Najczęściej grani wykonawcy', stTopAlbums: 'Albumy', stDays: 'Słuchanie wg dni', stMonths: 'Słuchanie wg miesięcy',
    stClear: 'Wyczyść historię…', stClearQ: 'Usunąć całą historię słuchania? Tego nie da się cofnąć.', stEmpty: 'Brak historii w tym okresie. Utwór liczy się po 30 s słuchania (albo po połowie krótszego utworu).',
    stOff: 'Zapisywanie historii jest wyłączone w Ustawieniach.', stNote: 'Historia jest zapisywana tylko na tym komputerze, od wersji 1.1.0.', stCleared: 'Historia wyczyszczona',
    search: 'Szukaj', filter: 'Szukaj', appleMusic: 'Apple Music', home: 'Główna', library: 'Biblioteka', recent: 'Ostatnio dodane', artists: 'Wykonawcy',
    albums: 'Albumy', songs: 'Utwory', playlists: 'Playlisty', recentlyPlayed: 'Ostatnio odtwarzane', heavy: 'Często słuchane', madeForYou: 'Dla Ciebie',
    play: 'Odtwórz', shuffle: 'Losowo', playNext: 'Odtwórz jako następny', playLater: 'Odtwórz później', addLib: 'Dodaj do biblioteki',
    addPl: 'Dodaj do playlisty', goAlbum: 'Przejdź do albumu', goArtist: 'Przejdź do wykonawcy', copyLink: 'Kopiuj link', queue: 'Następne', history: 'Odtworzone',
    nothing: 'Nic nie gra', lyrics: 'Tekst', noLyrics: 'Brak tekstu dla tego utworu', loadingLyrics: 'Wczytywanie tekstu…', cover: 'Widok okładki',
    signInTitle: 'Witaj w Apple Music', signInText: 'Zaloguj się swoim Apple ID, aby słuchać muzyki z subskrypcji Apple Music.', signIn: 'Zaloguj się Apple ID',
    tokenErr: 'Nie udało się pobrać klucza Apple Music. Sprawdź połączenie z internetem.', retry: 'Spróbuj ponownie', loading: 'Wczytywanie…',
    empty: 'Brak elementów', noResults: 'Brak wyników', inLibrary: 'Twoja biblioteka', added: 'Dodano do biblioteki', addedTo: 'Dodano do: ', removePl: 'Usuń z playlisty', removedFrom: 'Usunięto z: ', queued: 'Dodano do kolejki',
    loved: 'Lubię to!', love: 'Lubię to!', unlove: 'Usuń z Lubię to!', lovedAdd: 'Dodano do Lubię to!', lovedDel: 'Usunięto z Lubię to!', undo: 'Cofnij',
    lovedEmpty: 'Kliknij serduszko przy utworze, a pojawi się tutaj.', lovedLoading: 'Sprawdzam polubione utwory…',
    copied: 'Skopiowano link', songsN: (n) => n + (n === 1 ? ' utwór' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? ' utwory' : ' utworów'),
    min: ' min', title: 'Tytuł', artist: 'Wykonawca', album: 'Album', time: 'Czas', topSongs: 'Najpopularniejsze utwory', fullAlbums: 'Albumy', singles: 'Single i EP',
    sizer: 'Przeciągnij, aby zmienić szerokość · dwuklik lub Ctrl+B chowa i pokazuje pasek',
    playErr: 'Nie można odtworzyć utworu', error: 'Błąd: ', volume: 'Głośność', repeat: 'Powtarzaj', prev: 'Poprzedni', next: 'Następny', close: 'Zamknij (Esc)', stations: 'Stacje', radio: 'Radio', albumK: 'Album', playlistK: 'Playlista',
    wbNav: 'Dodaj z komputera', wbTitle: 'Synchronizuj z iPhonem', wbExp: 'Eksperymentalne',
    wbIntro: 'Dodaje utwory i albumy z dysku do Twojej biblioteki Apple Music, więc są też na iPhonie. Działa przez Apple Music dla Windows w WinBoat: zaloguj się tam raz i włącz Ustawienia → Ogólne → „Synchronizuj bibliotekę”.',
    wbFolder: 'Dodaj folder albumu…', wbFiles: 'Dodaj utwory…', wbChecking: 'Sprawdzam WinBoat…', wbReady: 'WinBoat gotowy', wbReadyOn: 'WinBoat gotowy · Windows działa', wbReadyOff: 'WinBoat gotowy · Windows wyłączony (włączy się sam)',
    wbFormats: 'MP3, M4A, AAC, AIFF i WAV idą bez zmian; FLAC i OGG zamieniane są na ALAC / AAC (ffmpeg).',
    wbS_prepare: 'Przygotowuję pliki', wbS_boot: 'Uruchamiam Windows (WinBoat)…', wbS_connect: 'Łączę z Windows…', wbS_start: 'Otwieram Apple Music…', wbS_copy: 'Przekazuję pliki do Windows',
    wbS_import: 'Apple Music dodaje utwory do biblioteki', wbS_uploading: 'Gotowe: utwory są w bibliotece',
    wbUploadNote: 'Apple Music wysyła je teraz do iCloud. Zostaw jego okno otwarte, aż na dole zniknie „Uaktualniam bibliotekę…” (przy większych albumach kilka–kilkanaście minut; okno może wtedy chwilowo nie reagować), potem je zamknij. Gdy okno zastygnie lub zniknie, kliknij „Pokaż okno Apple Music”. Utwory pojawią się na iPhonie i tutaj w Ostatnio dodanych.',
    wbCloseWin: 'Zamknij okno Apple Music', wbStop: 'Wyłącz Windows', wbS_stopping: 'Wyłączam Windows…', wbS_stopped: 'Windows wyłączony', wbCancel: 'Przerwij', wbSt1: 'Składniki: Docker, FreeRDP 3, WinBoat', wbSt1h: 'Brakuje: ', wbInstall: 'Zainstaluj', wbSt2: 'Dostęp do Dockera', wbSt2h: 'Doda Cię do grupy docker (razem z instalacją).',
    wbSt2r: 'Jesteś już w grupie docker: uruchom komputer ponownie, żeby zadziałało (wylogowanie nie wystarcza).', wbReboot: 'Uruchom ponownie',
    wbSt3: 'Windows w WinBoat', wbSt3h: 'Otwórz WinBoat, zainstaluj Windows 11 i zgódź się na udostępnienie katalogu domowego (ok. 30–60 min).', wbOpenWB: 'Otwórz WinBoat',
    wbSt4: 'Apple Music w Windows', wbSt4h: 'Zainstaluje Apple Music ze Sklepu Microsoft.', wbSt4u: 'Sprawdzę, gdy Windows będzie włączony.', wbInstallAM: 'Zainstaluj Apple Music',
    wbSt5: 'Zaloguj się i włącz synchronizację', wbSt5h: 'W oknie Apple Music zaloguj się swoim Apple ID i włącz Ustawienia → Ogólne → „Synchronizuj bibliotekę”. Wystarczy raz.',
    wbHelp: 'Jak to skonfigurować?', wbRecheck: 'Sprawdź ponownie',
    wbP_find: 'Szukam najnowszego WinBoat…', wbP_download: 'Pobieram WinBoat', wbP_install: 'Instaluję składniki (potwierdź hasłem w oknie systemowym)…', wbP_installed: 'Składniki zainstalowane',
    wbP_rebootNote: 'Uruchom teraz komputer ponownie, potem wróć tutaj i otwórz WinBoat, żeby zainstalować Windows.', wbP_amInstall: 'Instaluję Apple Music w Windows (Sklep Microsoft)…', wbP_amInstalled: 'Apple Music zainstalowany', wbS_closed: 'Okno Apple Music zamknięte', wbShow: 'Pokaż okno Apple Music', wbS_shown: 'Okno Apple Music otwarte', wbClosedNote: 'Jeśli wysyłanie do iCloud jeszcze trwało, dokończy się przy następnym otwarciu Apple Music. Windows możesz teraz wyłączyć.',
    wbSkipped: 'pominięte (brak ffmpeg lub błąd konwersji): ', wbBusy: 'Synchronizacja już trwa',
    wbE: { dockerPerm: 'Brak dostępu do Dockera: dodaj się do grupy docker i uruchom komputer ponownie.', noDocker: 'Nie znaleziono Dockera. Zainstaluj WinBoat razem z Dockerem.',
      noWinboat: 'Nie znaleziono maszyny WinBoat. Zainstaluj w WinBoat Windows, a w nim Apple Music.', noShare: 'WinBoat nie udostępnia katalogu domowego w Windows (opcja przy instalacji WinBoat).',
      noFreerdp: 'Brak FreeRDP 3 (pakiet freerdp3-x11).', noAudio: 'Nie znaleziono plików audio.', noAutoFolder: 'Apple Music w Windows nie ma jeszcze biblioteki: otwórz go raz w WinBoat i zaloguj się.',
      importTimeout: 'Apple Music nie przyjął wszystkich plików na czas.', bootTimeout: 'Windows nie uruchomił się w ciągu 5 minut.', rdpFailed: 'Nie udało się połączyć z Windows (RDP).',
      sessionClosed: 'Okno Windows zostało zamknięte przed końcem.', cancelled: 'Przerwano.', dockerStop: 'Nie udało się wyłączyć Windows.', noPkgs: 'Brakuje składników: zainstaluj je poniżej.', noGroup: 'Nie masz dostępu do Dockera: zainstaluj składniki poniżej.', needReboot: 'Uruchom komputer ponownie, żeby zadziałał dostęp do Dockera.', noAppleMusic: 'W Windows nie ma Apple Music: zainstaluj go poniżej.', authCancelled: 'Anulowano okno z hasłem.', installFailed: 'Instalacja składników nie powiodła się (sprawdź internet i apt).', noWinboatDeb: 'Nie znaleziono paczki WinBoat w jego wydaniach na GitHubie.', downloadSize: 'Pobieranie WinBoat nie powiodło się.', amInstallFailed: 'Nie udało się zainstalować Apple Music (Sklep Microsoft). Spróbuj ręcznie w WinBoat.', badUser: 'Nietypowa nazwa użytkownika.' }
  } : {
    adv: 'Advanced', advTitle: 'Advanced Search', fArtist: 'Artist', fAlbum: 'Album', fSong: 'Song', fGenre: 'Genre', fFrom: 'Year from', fTo: 'Year to',
    fShow: 'Show', showAll: 'Songs and albums', showSongs: 'Songs', showAlbums: 'Albums', fLoved: 'Loved only', fAny: 'any', fClear: 'Clear', fGo: 'Search',
    advCat: 'Apple Music searches by text; year and genre narrow the first 100 results.', advNeed: 'Type some text or choose a filter.', moreRows: (n) => `and ${n} more – narrow the filters`,
    stats: 'Statistics', p7: '7 days', p30: '30 days', pYear: 'Year', pAll: 'All', stTime: 'listening time', stPlays: 'plays', stSongs: 'different songs', stArtists: 'artists',
    stTopSongs: 'Most played songs', stTopArtists: 'Most played artists', stTopAlbums: 'Albums', stDays: 'Listening by day', stMonths: 'Listening by month',
    stClear: 'Clear history…', stClearQ: 'Delete the whole listening history? This cannot be undone.', stEmpty: 'No history in this period. A song counts after 30 s of listening (or half of a shorter song).',
    stOff: 'Listening history is turned off in Settings.', stNote: 'The history is kept only on this computer, from version 1.1.0 on.', stCleared: 'History cleared',
    search: 'Search', filter: 'Search', appleMusic: 'Apple Music', home: 'Home', library: 'Library', recent: 'Recently Added', artists: 'Artists',
    albums: 'Albums', songs: 'Songs', playlists: 'Playlists', recentlyPlayed: 'Recently Played', heavy: 'Heavy Rotation', madeForYou: 'Made for You',
    play: 'Play', shuffle: 'Shuffle', playNext: 'Play Next', playLater: 'Play Later', addLib: 'Add to Library',
    addPl: 'Add to Playlist', goAlbum: 'Go to Album', goArtist: 'Go to Artist', copyLink: 'Copy Link', queue: 'Playing Next', history: 'History',
    nothing: 'Nothing playing', lyrics: 'Lyrics', noLyrics: 'No lyrics for this song', loadingLyrics: 'Loading lyrics…', cover: 'Cover view',
    signInTitle: 'Welcome to Apple Music', signInText: 'Sign in with your Apple ID to listen with your Apple Music subscription.', signIn: 'Sign in with Apple ID',
    tokenErr: 'Could not get the Apple Music key. Check your internet connection.', retry: 'Try again', loading: 'Loading…',
    empty: 'Nothing here', noResults: 'No results', inLibrary: 'Your Library', added: 'Added to Library', addedTo: 'Added to: ', removePl: 'Remove from Playlist', removedFrom: 'Removed from: ', queued: 'Added to queue',
    loved: 'Loved', love: 'Love', unlove: 'Remove from Loved', lovedAdd: 'Added to Loved', lovedDel: 'Removed from Loved', undo: 'Undo',
    lovedEmpty: 'Click the heart next to a song and it shows up here.', lovedLoading: 'Checking your loved songs…',
    copied: 'Link copied', songsN: (n) => n + (n === 1 ? ' song' : ' songs'),
    min: ' min', title: 'Title', artist: 'Artist', album: 'Album', time: 'Time', topSongs: 'Top Songs', fullAlbums: 'Albums', singles: 'Singles & EPs',
    sizer: 'Drag to resize · double-click or Ctrl+B hides and shows the sidebar',
    playErr: 'Cannot play this song', error: 'Error: ', volume: 'Volume', repeat: 'Repeat', prev: 'Previous', next: 'Next', close: 'Close (Esc)', stations: 'Stations', radio: 'Radio', albumK: 'Album', playlistK: 'Playlist',
    wbNav: 'Add from computer', wbTitle: 'Sync with iPhone', wbExp: 'Experimental',
    wbIntro: 'Adds songs and albums from your disk to your Apple Music library, so they are on your iPhone too. Works through Apple Music for Windows in WinBoat: sign in there once and turn on Settings → General → “Sync Library”.',
    wbFolder: 'Add album folder…', wbFiles: 'Add songs…', wbChecking: 'Checking WinBoat…', wbReady: 'WinBoat ready', wbReadyOn: 'WinBoat ready · Windows is running', wbReadyOff: 'WinBoat ready · Windows is off (starts by itself)',
    wbFormats: 'MP3, M4A, AAC, AIFF and WAV go as they are; FLAC and OGG are converted to ALAC / AAC (ffmpeg).',
    wbS_prepare: 'Preparing files', wbS_boot: 'Starting Windows (WinBoat)…', wbS_connect: 'Connecting to Windows…', wbS_start: 'Opening Apple Music…', wbS_copy: 'Handing the files to Windows',
    wbS_import: 'Apple Music is adding the songs to your library', wbS_uploading: 'Done: the songs are in your library',
    wbUploadNote: 'Apple Music is now uploading them to iCloud. Keep its window open until “Updating Library…” at the bottom is gone (a few to a dozen minutes for bigger albums; the window may not respond for a while meanwhile), then close it. If the window freezes or disappears, click “Show Apple Music window”. The songs will show on your iPhone and here in Recently Added.',
    wbCloseWin: 'Close Apple Music window', wbStop: 'Shut down Windows', wbS_stopping: 'Shutting down Windows…', wbS_stopped: 'Windows is off', wbCancel: 'Stop', wbSt1: 'Components: Docker, FreeRDP 3, WinBoat', wbSt1h: 'Missing: ', wbInstall: 'Install', wbSt2: 'Docker access', wbSt2h: 'Adds you to the docker group (together with the install).',
    wbSt2r: 'You are in the docker group already: restart the computer for it to work (logging out is not enough).', wbReboot: 'Restart',
    wbSt3: 'Windows in WinBoat', wbSt3h: 'Open WinBoat, install Windows 11 and allow it to share your home folder (about 30–60 min).', wbOpenWB: 'Open WinBoat',
    wbSt4: 'Apple Music in Windows', wbSt4h: 'Installs Apple Music from the Microsoft Store.', wbSt4u: 'Checked while Windows is running.', wbInstallAM: 'Install Apple Music',
    wbSt5: 'Sign in and turn on sync', wbSt5h: 'In the Apple Music window sign in with your Apple ID and turn on Settings → General → “Sync Library”. Once is enough.',
    wbHelp: 'How to set this up?', wbRecheck: 'Check again',
    wbP_find: 'Looking for the latest WinBoat…', wbP_download: 'Downloading WinBoat', wbP_install: 'Installing the components (confirm with your password in the system dialog)…', wbP_installed: 'Components installed',
    wbP_rebootNote: 'Restart the computer now, then come back here and open WinBoat to install Windows.', wbP_amInstall: 'Installing Apple Music in Windows (Microsoft Store)…', wbP_amInstalled: 'Apple Music installed', wbS_closed: 'Apple Music window closed', wbShow: 'Show Apple Music window', wbS_shown: 'Apple Music window is open', wbClosedNote: 'If the iCloud upload was still running, it finishes the next time Apple Music opens. You can shut Windows down now.',
    wbSkipped: 'skipped (no ffmpeg or conversion failed): ', wbBusy: 'A sync is already running',
    wbE: { dockerPerm: 'No access to Docker: add yourself to the docker group and restart the computer.', noDocker: 'Docker not found. Install WinBoat together with Docker.',
      noWinboat: 'No WinBoat machine found. Install Windows in WinBoat and Apple Music in it.', noShare: 'WinBoat does not share your home folder with Windows (an option when installing WinBoat).',
      noFreerdp: 'FreeRDP 3 is missing (package freerdp3-x11).', noAudio: 'No audio files found.', noAutoFolder: 'Apple Music in Windows has no library yet: open it once in WinBoat and sign in.',
      importTimeout: 'Apple Music did not take all the files in time.', bootTimeout: 'Windows did not start within 5 minutes.', rdpFailed: 'Could not connect to Windows (RDP).',
      sessionClosed: 'The Windows window was closed before the end.', cancelled: 'Stopped.', dockerStop: 'Could not shut down Windows.', noPkgs: 'Components are missing: install them below.', noGroup: 'No access to Docker: install the components below.', needReboot: 'Restart the computer for Docker access to work.', noAppleMusic: 'Apple Music is not installed in Windows: install it below.', authCancelled: 'The password dialog was cancelled.', installFailed: 'Installing the components failed (check the internet and apt).', noWinboatDeb: 'No WinBoat package found in its GitHub releases.', downloadSize: 'Downloading WinBoat failed.', amInstallFailed: 'Could not install Apple Music (Microsoft Store). Try by hand in WinBoat.', badUser: 'Unusual user name.' }
  };

  // ======================= helpers =======================
  const $ = (s, r) => (r || document).querySelector(s);
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'style') n.style.cssText = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    return n;
  }
  const P = {
    play: 'M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z',
    pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
    next: 'M5 6.2v11.6a.8.8 0 0 0 1.2.7L14 13v4.8a.8.8 0 0 0 1.2.7l.1-.1V6.6l-.1-.1a.8.8 0 0 0-1.2.7V11L6.2 5.5A.8.8 0 0 0 5 6.2zM17 5.5h2v13h-2z',
    prev: 'M19 6.2v11.6a.8.8 0 0 1-1.2.7L10 13v4.8a.8.8 0 0 1-1.2.7l-.1-.1V6.6l.1-.1a.8.8 0 0 1 1.2.7V11l7.8-5.5a.8.8 0 0 1 1.2.7zM5 5.5h2v13H5z',
    shuffle: 'M17 3l4 4-4 4V8h-2.2c-1 0-1.9.5-2.5 1.3l-5 7A5 5 0 0 1 3.2 18H2v-2h1.2c1 0 1.9-.5 2.5-1.3l5-7A5 5 0 0 1 14.8 6H17V3zM2 6h1.2a5 5 0 0 1 4 2l.6.8-1.2 1.7-1-1.3C5 8.5 4.2 8 3.2 8H2V6zm12.8 10H17v-3l4 4-4 4v-3h-2.2a5 5 0 0 1-4-2l-.6-.8 1.2-1.7 1 1.3c.6.8 1.5 1.2 2.4 1.2z',
    repeat: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
    lyrics: 'M3 4h18v2H3zm0 5h12v2H3zm0 5h18v2H3zm0 5h12v2H3z',
    queue: 'M3 5h13v2H3zm0 4h13v2H3zm0 4h8v2H3zm15-1v5.3a2.5 2.5 0 1 0 2 2.45V14h2v-2z',
    close: 'M6.4 5L12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z',
    vol: 'M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 0 1 0 7l-1.4-1.4a3 3 0 0 0 0-4.2zM18.5 6a8.5 8.5 0 0 1 0 12l-1.4-1.4a6.5 6.5 0 0 0 0-9.2z',
    mute: 'M4 9h4l5-4v14l-5-4H4zm12.3.3 1.4-1.4L20 10.2l2.3-2.3 1.4 1.4-2.3 2.3 2.3 2.3-1.4 1.4-2.3-2.3-2.3 2.3-1.4-1.4 2.3-2.3z',
    back: 'M15.4 5.4 14 4l-8 8 8 8 1.4-1.4L8.8 12z',
    home: 'M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z',
    heart: 'M12 20.5s-7.6-4.6-9.5-9.4C1.2 7.8 3.3 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.5 0 5.6 3.3 4.3 6.6-1.9 4.8-9.5 9.4-9.5 9.4z',
    clock: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm1 3v5.4l3.6 2.1-1 1.7L11 13.6V7z',
    mic: 'M12 2a4 4 0 0 1 4 4v5a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4zm-7 9h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.9V21h-2v-3.1A7 7 0 0 1 5 11z',
    album: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z',
    note: 'M10 3h10v4h-8v10.5A3.5 3.5 0 1 1 10 14.3z',
    list: 'M4 5h3v3H4zm5 0h11v3H9zm-5 5.5h3v3H4zm5 0h11v3H9zM4 16h3v3H4zm5 0h11v3H9z',
    expand: 'M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 4v-4h2v6h-6v-2z',
    chev: 'M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z',
    gear: 'M19.1 12.9a7 7 0 0 0 0-1.8l2-1.6a.5.5 0 0 0 .1-.6l-1.9-3.3a.5.5 0 0 0-.6-.2l-2.4 1a7 7 0 0 0-1.6-.9L14.4 3a.5.5 0 0 0-.5-.4h-3.8a.5.5 0 0 0-.5.4l-.4 2.5a7 7 0 0 0-1.6.9l-2.4-1a.5.5 0 0 0-.6.2L2.7 8.9a.5.5 0 0 0 .1.6l2 1.6a7 7 0 0 0 0 1.8l-2 1.6a.5.5 0 0 0-.1.6l1.9 3.3c.1.2.4.3.6.2l2.4-1c.5.4 1 .7 1.6.9l.4 2.5c0 .2.3.4.5.4h3.8c.2 0 .5-.2.5-.4l.4-2.5a7 7 0 0 0 1.6-.9l2.4 1c.2.1.5 0 .6-.2l1.9-3.3a.5.5 0 0 0-.1-.6zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z',
    upload: 'M12 3l5 5h-3.5v6h-3V8H7zM5 16h2v3h10v-3h2v5H5z',
    tune: 'M3 6h10v2H3zm14 0h4v2h-4zm-3-2h2v6h-2zM3 16h4v2H3zm8 0h10v2H11zm-3-2h2v6H8z',
    chart: 'M4 20V10h3v10zm6.5 0V4h3v16zM17 20v-7h3v7z',
    find: 'M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
    folder: 'M3 6.5A2.5 2.5 0 0 1 5.5 4h4.2l2 2h6.8A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z',
    radio: 'M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zm2.6-1.6L15.9 3l.7 1.9L10 7.3zM8 11a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm7 1v1.5h4V12zm0 3v1.5h4V15z'
  };
  function icon(name) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', P[name]);
    s.appendChild(p); return s;
  }
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600); const m = Math.floor(s % 3600 / 60); return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  function artUrl(a, size) {
    const u = a && (a.url || a);
    if (!u || typeof u !== 'string') return '';
    const px = Math.round(size * DPR);
    return u.replace('{w}', px).replace('{h}', px).replace('{c}', 'bb').replace('{f}', 'webp');
  }
  function img(src, cls) {
    const i = el('img', { class: cls || '', alt: '', loading: 'lazy', decoding: 'async' });
    if (src) { i.onload = () => i.classList.add('ok'); i.onerror = () => i.remove(); i.src = src; }
    return i;
  }
  function placeholder(kind) {
    const d = el('div', { style: 'width:100%;height:100%;display:grid;place-items:center;background:linear-gradient(135deg,var(--accent2),var(--accent));color:#fff' });
    const i = icon(kind === 'artist' ? 'mic' : kind === 'playlist' ? 'list' : kind === 'station' ? 'radio' : 'note'); i.style.cssText = 'width:38%;height:38%;opacity:.9';
    d.appendChild(i); return d;
  }
  let toastT;
  function toast(msg, action) {
    const t = $('#toast'); t.textContent = msg; t.classList.toggle('act', !!action);
    if (action) t.appendChild(el('button', { text: action.label, onclick: () => { t.classList.remove('show', 'act'); action.onclick(); } }));
    t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show', 'act'), action ? 5000 : 2200);
  }
  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  // ======================= MusicKit + API =======================
  let mk = null, devToken = null, sf = 'us';
  const API = 'https://amp-api.music.apple.com';

  async function loadMusicKit() {
    if (cfg.mock) { await loadScript('mock/mock.js'); return; }
    if (window.MusicKit && window.MusicKit.configure) return;
    await new Promise((res, rej) => {
      document.addEventListener('musickitloaded', res, { once: true });
      loadScript('https://js-cdn.music.apple.com/musickit/v3/musickit.js').catch(rej);
      setTimeout(() => (window.MusicKit ? res() : rej(new Error('MusicKit load timeout'))), 30000);
    });
  }
  function loadScript(src) {
    return new Promise((res, rej) => { const s = el('script', { src, async: true }); s.onload = res; s.onerror = () => rej(new Error('load ' + src)); document.head.appendChild(s); });
  }

  const memo = new Map();
  async function api(path, opts) {
    opts = opts || {};
    let url = path.startsWith('http') ? path : API + path;
    if (opts.params) { const u = new URL(url); for (const k in opts.params) u.searchParams.set(k, opts.params[k]); url = u.toString(); }
    const method = opts.method || 'GET';
    const key = method === 'GET' ? url : null;
    if (key && !opts.fresh && memo.has(key)) return memo.get(key);
    const p = (async () => {
      if (cfg.mock) return window.__mockApi(url, method, opts.body);
      const headers = { Authorization: 'Bearer ' + devToken };
      if (mk && mk.musicUserToken) headers['Media-User-Token'] = mk.musicUserToken;
      if (opts.body) headers['Content-Type'] = 'application/json';
      // your library (/v1/me/…) always comes from Apple: the browser's HTTP cache would otherwise keep, even
      // across restarts, a list from before songs were added (e.g. by Sync with iPhone)
      const r = await fetch(url, { method, headers, body: opts.body ? JSON.stringify(opts.body) : undefined,
        cache: url.includes('/v1/me/') ? 'no-store' : 'default' });
      if (r.status === 401 && !sessionStorage.getItem('lamp.tokenRetry')) {
        sessionStorage.setItem('lamp.tokenRetry', '1');
        await window.lamp.token(true); window.lamp.reload(); return new Promise(() => {});
      }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      sessionStorage.removeItem('lamp.tokenRetry');
      const txt = await r.text();
      return txt ? JSON.parse(txt) : {};
    })();
    if (key) { memo.set(key, p); p.catch(() => memo.delete(key)); if (memo.size > 400) memo.delete(memo.keys().next().value); }
    return p;
  }
  const lib = (p) => '/v1/me/library' + p;
  const cat = (p) => `/v1/catalog/${sf}` + p;

  // ======================= model =======================
  function kindOf(type) {
    type = String(type || '').replace('library-', '');
    if (type === 'albums') return 'album';
    if (type === 'playlists') return 'playlist';
    if (type === 'songs' || type === 'music-videos') return 'song';
    if (type === 'artists') return 'artist';
    if (type === 'stations') return 'station';
    return type;
  }
  function norm(r) {
    if (!r) return null;
    const a = r.attributes || {};
    const pp = a.playParams || {};
    const catRel = r.relationships && r.relationships.catalog && r.relationships.catalog.data && r.relationships.catalog.data[0];
    const artwork = a.artwork || (catRel && catRel.attributes && catRel.attributes.artwork) || null;
    return {
      id: r.id, type: r.type, kind: kindOf(r.type), lib: String(r.type || '').startsWith('library-'),
      name: a.name || (a.title && a.title.stringForDisplay) || '', artist: a.artistName || a.curatorName || '', album: a.albumName || '',
      artwork, catalogId: pp.catalogId || (catRel && catRel.id) || (!String(r.type).startsWith('library-') ? r.id : null),
      duration: a.durationInMillis || 0, track: a.trackNumber, disc: a.discNumber, explicit: a.contentRating === 'explicit',
      url: a.url || '', date: a.releaseDate || a.lastModifiedDate || '', count: a.trackCount, desc: (a.description && (a.description.standard || a.description.short)) || (a.editorialNotes && (a.editorialNotes.standard || a.editorialNotes.short)) || '',
      genre: (a.genreNames || [])[0] || '', canEdit: !!a.canEdit, playable: !!(a.playParams), raw: r
    };
  }
  const rel = (r, name) => (r && r.relationships && r.relationships[name]) || null;

  // ======================= navigation =======================
  const main = $('#main'), view = $('#view');
  // M3 album/playlist page: mark it "stuck" when the column header reaches the top bar (CSS makes both solid)
  main.addEventListener('scroll', () => {
    for (const v of main.querySelectorAll('.m3')) {
      const th = v.querySelector('.thead'), vh = v.querySelector(':scope > .vhead');
      if (!th) continue;
      const top = vh ? vh.offsetHeight : 0;
      if (th.style.top !== top + 'px') th.style.top = top + 'px';   // the column header sits right under the top bar
      v.classList.toggle('stuck', th.getBoundingClientRect().top <= main.getBoundingClientRect().top + top + 1);
    }
  }, { passive: true });
  let stack = [];
  const ROUTES = {};
  function go(route, args, opts) {
    opts = opts || {};
    const cur = stack[stack.length - 1];
    if (cur) cur.scroll = main.scrollTop;
    const entry = { route, args: args || {}, node: null, scroll: 0 };
    if (opts.root) stack = [entry]; else stack.push(entry);
    if (stack.length > 30) stack.shift();
    show(entry, true);
    markNav();
  }
  function back() {
    if (stack.length < 2) return;
    stack.pop();
    show(stack[stack.length - 1], false);
    markNav();
  }
  function show(entry, fresh) {
    view.textContent = '';
    if (!entry.node) {
      entry.node = el('div');
      const r = ROUTES[entry.route];
      try { r(entry.node, entry.args); } catch (e) { entry.node.appendChild(el('div', { class: 'empty', text: S.error + e.message })); }
    }
    view.appendChild(entry.node);
    main.scrollTop = fresh ? 0 : entry.scroll;
    refreshNowMarks();
  }
  function head(title, node) {
    const h = el('div', { class: 'vhead' });
    if (stack.length > 1) h.appendChild(el('button', { class: 'back', title: '←', onclick: back }, icon('back')));
    h.appendChild(el('h1', { text: title }));
    node.appendChild(h);
    return h;
  }

  // sidebar: groups that fold (the Dock layout shows the arrow; the state is kept per group)
  const nav = $('#nav');
  const store = (k, set) => { try { localStorage.setItem(k, JSON.stringify([...set])); } catch (_) {} };
  const loadSet = (k) => { try { return new Set(JSON.parse(localStorage.getItem(k) || '[]')); } catch (_) { return new Set(); } };
  const closedGroups = loadSet('lamp.closedGroups'), openFolders = loadSet('lamp.openFolders');
  function group(key, title) {
    const body = el('div', { class: 'gbody' }), cnt = el('span', { class: 'gcount' });
    const g = el('div', { class: 'grp' + (closedGroups.has(key) ? ' closed' : '') });
    g.append(el('button', { class: 'nsec', onclick: () => {
      if (g.classList.toggle('closed')) closedGroups.add(key); else closedGroups.delete(key);
      store('lamp.closedGroups', closedGroups);
    } }, el('span', { text: title }), cnt, icon('chev')), body);
    nav.appendChild(g);
    return { body, cnt };
  }
  const navItem = (r, t, i) => el('button', { class: 'nitem', 'data-r': r, onclick: () => go(r, {}, { root: true }) },
    icon(i), el('span', { text: t }));
  group('am', S.appleMusic).body.append(navItem('home', S.home, 'home'), navItem('radio', S.radio, 'radio'));
  const gLib = group('lib', S.library);
  gLib.body.append(navItem('recent', S.recent, 'clock'), navItem('loved', S.loved, 'heart'), navItem('artists', S.artists, 'mic'),
    navItem('albums', S.albums, 'album'), navItem('songs', S.songs, 'note'), navItem('stats', S.stats, 'chart'));
  const wbNav = el('button', { class: 'nitem wbnav', title: S.wbTitle + ' · ' + S.wbExp, onclick: () => wbSheet.open() }, icon('upload'), el('span', { text: S.wbNav }));
  gLib.body.appendChild(wbNav);
  const gPl = group('pl', S.playlists);
  const plBox = gPl.body;
  let nowPl = null;  // id of the playlist that is playing (marked in the sidebar)
  function markNav() {
    const root = stack[0];
    nav.querySelectorAll('.nitem').forEach((b) => {
      b.classList.toggle('on', !!(root && ((b.dataset.r === root.route && !b.dataset.pl) || (b.dataset.pl && root.args.id === b.dataset.pl))));
      b.classList.toggle('playing', !!(nowPl && b.dataset.pl === nowPl));
    });
  }
  let myPlaylists = [];
  function plItem(p) {
    const src = artUrl(p.artwork, 56);
    return el('button', { class: 'nitem pl' + (src ? ' thumb' : ''), 'data-r': 'detail', 'data-pl': p.id, title: p.name,
      onclick: () => go('detail', { id: p.id, type: p.type }, { root: true }), oncontextmenu: (e) => cardMenu(e, p) },
    icon('list'), src ? img(src, 'th') : null, el('span', { text: p.name }), el('span', { class: 'eq' }, el('i'), el('i'), el('i')));
  }
  const isFolder = (r) => String(r.type || '').includes('folder');
  function folderItem(r) {
    const key = r.id, kids = el('div', { class: 'nest' });
    let loaded = false;
    const wrap = el('div', { class: 'fold' + (openFolders.has(key) ? ' open' : '') });
    const fill = async () => { loaded = true; try { await fillFolder(kids, r.id); } catch (_) { loaded = false; } };
    wrap.append(el('button', { class: 'nitem folder', title: (r.attributes || {}).name || '', onclick: () => {
      const open = wrap.classList.toggle('open');
      if (open) openFolders.add(key); else openFolders.delete(key);
      store('lamp.openFolders', openFolders);
      if (open && !loaded) fill();
    } }, icon('folder'), el('span', { text: (r.attributes || {}).name || '' }), icon('chev')), kids);
    if (openFolders.has(key)) fill();
    return wrap;
  }
  async function fetchAll(path) {
    let next = path; const out = [];
    while (next && out.length < 500) { const r = await api(next, { fresh: true }); out.push(...(r.data || [])); next = r.next; }
    return out;
  }
  async function fillFolder(box, id) {
    const items = await fetchAll(lib(`/playlist-folders/${id}/children?limit=100`));
    box.textContent = '';
    for (const r of items.filter(inSidebar)) box.appendChild(isFolder(r) ? folderItem(r) : plItem(norm(r)));
    markNav();
  }
  // Apple's "Favourite Songs" playlist is what the Loved page shows, so the sidebar leaves it out
  const FAV_RE = /^(favou?rite songs|ulubione( utwory)?|favoriten|chansons favorites|canciones favoritas|brani preferiti)$/i;
  const isFavPl = (name) => FAV_RE.test(String(name || '').trim());
  const inSidebar = (r) => isFolder(r) || !isFavPl((r.attributes || {}).name);
  let homeMarked = false;  // startup.log times only the first Home after start
  async function loadPlaylists() {
    try {
      const out = (await fetchAll(lib('/playlists?limit=100'))).map(norm);
      myPlaylists = out;  // all playlists (also those inside folders), used by "Add to Playlist"
      void out.length;
      // Playlist folders as in Apple Music; without folders (or if the API refuses) a plain list
      let root = [];
      try { root = await fetchAll(lib('/playlist-folders/p.playlistsroot/children?limit=100')); } catch (_) {}
      plBox.textContent = '';
      if (root.some(isFolder)) for (const r of root.filter(inSidebar)) plBox.appendChild(isFolder(r) ? folderItem(r) : plItem(norm(r)));
      else for (const p of out) if (!isFavPl(p.name)) plBox.appendChild(plItem(p));
      markNav();
    } catch (e) { console.warn('playlists', e); }
  }
  // numbers next to Artists / Albums / Songs (shown in the Dock layout)
  // item counts of Artists / Albums / Songs, shown small next to the page title
  const counts = {}, countExtra = { albums: 0 };
  const fmtN = (n) => n.toLocaleString(PL ? 'pl-PL' : 'en-US');
  function showCount(r) {
    const c = view.querySelector(`.vhead .hcount[data-r="${r}"]`);
    if (c && counts[r] != null) c.textContent = fmtN(counts[r] + (countExtra[r] || 0));
  }
  function loadCounts() {
    for (const r of ['artists', 'albums', 'songs']) {
      api(lib(`/${r}?limit=1`), { fresh: true }).then((x) => {
        const n = x && x.meta && x.meta.total;
        if (n != null) { counts[r] = n; showCount(r); }
      }).catch(() => {});
    }
  }
  // small filter field at the right of a page title: hides the cards / rows whose text does not match,
  // also the ones loaded later while scrolling (Albums, Artists, Songs)
  function headFilter(h, box) {
    const inp = el('input', { type: 'search', placeholder: S.filter, spellcheck: 'false', 'aria-label': S.filter });
    const wrap = el('label', { class: 'vfilter' }, icon('find'), inp);
    h.appendChild(wrap);
    const norm2 = (x) => String(x || '').toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    let q = [];
    const apply = (nodes) => { for (const n of nodes) if (n.nodeType === 1) n.hidden = q.length > 0 && !q.every((w) => norm2(n.textContent).includes(w)); };
    inp.addEventListener('input', () => { q = norm2(inp.value).split(/\s+/).filter(Boolean); apply(box.children); main.dispatchEvent(new Event('scroll')); });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Escape' && inp.value) { inp.value = ''; inp.dispatchEvent(new Event('input')); e.stopPropagation(); } });
    new MutationObserver((ms) => { if (q.length) ms.forEach((m) => apply(m.addedNodes)); }).observe(box, { childList: true });
    return inp;
  }
  function headCount(h, r) { h.appendChild(el('span', { class: 'hcount', 'data-r': r })); showCount(r); }
  $('.brand span').textContent = cfg.name;
  $('#ver').append(el('div', { text: `${cfg.name} ${cfg.version} · ${cfg.date}` }), el('div', { class: 'credit', text: 'Created by: JGu' }), el('div', { class: 'credit', text: 'Supported by Claude' }));

  // Sidebar: drag its right edge to resize (200–460 px); drag far left, double-click or Ctrl+B to hide it so the
  // page gets the whole width; the handle stays at the window edge to bring it back. Remembered per user.
  (() => {
    const app = $('#app');
    const sizer = el('div', { class: 'sizer', title: S.sizer });
    app.appendChild(sizer);
    let w = +(localStorage.getItem('lamp.sidew') || 0);
    let hidden = localStorage.getItem('lamp.sidehidden') === '1';
    const apply = () => {
      if (hidden) app.style.setProperty('--sidew', '0px');
      else if (w) app.style.setProperty('--sidew', w + 'px');
      else app.style.removeProperty('--sidew');               // layout default (Dock 290 px, Classic 236 px)
      document.body.classList.toggle('side-hidden', hidden);
    };
    const save = () => { try { localStorage.setItem('lamp.sidew', String(w || '')); localStorage.setItem('lamp.sidehidden', hidden ? '1' : '0'); } catch (_) {} };
    const toggle = () => { hidden = !hidden; apply(); save(); };
    sizer.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      sizer.setPointerCapture(e.pointerId);
      sizer.classList.add('drag'); document.body.classList.add('sizing');
      const left = app.getBoundingClientRect().left;
      const move = (ev) => {
        const x = ev.clientX - left;
        if (x < 120) { hidden = true; } else { hidden = false; w = Math.max(200, Math.min(460, Math.round(x))); }
        apply();
      };
      const up = () => { sizer.removeEventListener('pointermove', move); sizer.classList.remove('drag'); document.body.classList.remove('sizing'); save(); };
      sizer.addEventListener('pointermove', move);
      sizer.addEventListener('pointerup', up, { once: true });
      sizer.addEventListener('pointercancel', up, { once: true });
    });
    sizer.addEventListener('dblclick', toggle);
    document.addEventListener('keydown', (e) => { if (e.ctrlKey && !e.shiftKey && !e.altKey && (e.key === 'b' || e.key === 'B')) { e.preventDefault(); toggle(); } });
    apply();
  })();

  // Settings: the same options as the tray menu, also reachable inside the window (bottom of the sidebar)
  const prefs = (() => {
    const T = cfg.T, st = Object.assign({}, cfg.settings);
    const box = el('div', { id: 'prefs', class: 'sheet', onclick: (e) => { if (e.target === box) close(); } });
    const card = el('div', { class: 'sheetcard', role: 'dialog' });
    box.appendChild(card);
    $('#app').appendChild(box);
    const seg = (key, opts) => {
      const w = el('div', { class: 'seg' });
      opts.forEach(([v, t]) => w.appendChild(el('button', { 'data-v': v, text: t, onclick: () => set(key, v) })));
      w.dataset.k = key;
      return w;
    };
    const tog = (key, t) => el('label', { class: 'tog' }, el('span', { text: t }),
      el('input', { type: 'checkbox', 'data-k': key, onchange: (e) => set(key, e.target.checked) }));
    card.append(
      el('div', { class: 'sheethead' }, el('h2', { text: T.settings }),
        el('button', { class: 'ib', title: S.close, onclick: () => close() }, icon('close'))),
      el('div', { class: 'psec', text: T.general }),
      el('div', { class: 'prow' }, el('span', { text: T.theme }), seg('theme', [['system', T.themeSystem], ['aurora', T.themeAurora]])),
      el('div', { class: 'pnote', text: T.accentNote }),
      el('div', { class: 'prow' }, el('span', { text: T.layout }), seg('layout', [['dock', T.layoutDock], ['classic', T.layoutClassic]])),
      tog('notifications', T.notifications), tog('closeToTray', T.closeToTray), tog('startHidden', T.startHidden),
      tog('history', T.history || 'History'), el('div', { class: 'pnote', text: T.historyNote || '' }),
      el('div', { class: 'psec', text: T.account }),
      el('div', { class: 'prow btns' },
        el('button', { class: 'btn sec', text: T.reload, onclick: () => window.lamp.reload() }),
        el('button', { class: 'btn sec', text: T.signOut, onclick: () => { close(); window.lamp.action('signOut'); } })),
      el('div', { class: 'pver', text: `${cfg.name} ${cfg.version} · Created by: JGu · Supported by Claude` }));
    function sync(s) {
      Object.assign(st, s || {});
      card.querySelectorAll('.seg').forEach((w) => w.querySelectorAll('button').forEach((b) => b.classList.toggle('on', st[w.dataset.k] === b.dataset.v)));
      card.querySelectorAll('input[data-k]').forEach((i) => { i.checked = !!st[i.dataset.k]; });
    }
    function set(key, v) {
      st[key] = v; sync();
      if (key === 'theme') document.body.classList.toggle('aurora', v === 'aurora');
      if (key === 'layout') document.body.classList.toggle('dock', v === 'dock');
      window.lamp.setting(key, v);
    }
    function open() { sync(); box.classList.add('open'); }
    function close() { box.classList.remove('open'); }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('open')) { close(); e.stopPropagation(); } }, true);
    const btn = el('button', { class: 'nitem setbtn', onclick: open }, icon('gear'), el('span', { text: T.settings }));
    $('#side').insertBefore(btn, $('#ver'));
    sync();
    return { sync, open, get: () => st };
  })();

  // ---- Sync with iPhone (experimental): own files → Apple Music for Windows in WinBoat → iCloud ----
  const wbSheet = (() => {
    const box = el('div', { class: 'sheet' });
    const card = el('div', { class: 'sheetcard wbcard', role: 'dialog' });
    box.appendChild(card); $('#app').appendChild(box);
    const stat = el('div', { class: 'wbstat' }), step = el('div', { class: 'wbstep' }), bar = el('div', { class: 'wbbar' }, el('i'));
    const note = el('div', { class: 'pnote wbnote' }), acts = el('div', { class: 'prow btns wbacts' });
    const setup = el('div', { class: 'wbsetup' });
    let lastSt = null;
    const bFolder = el('button', { class: 'btn', text: S.wbFolder, onclick: () => pick('folder') });
    const bFiles = el('button', { class: 'btn sec', text: S.wbFiles, onclick: () => pick('files') });
    const bCancel = el('button', { class: 'btn sec', text: S.wbCancel, onclick: () => window.lamp.wb('cancel') });
    const bClose = el('button', { class: 'btn', text: S.wbCloseWin, onclick: () => window.lamp.wb('close') });
    const bStop = el('button', { class: 'btn sec', text: S.wbStop, onclick: () => window.lamp.wb('stop') });
    const bShow = el('button', { class: 'btn sec', text: S.wbShow, onclick: () => window.lamp.wb('show') });
    card.append(
      el('div', { class: 'sheethead' }, el('h2', { text: S.wbTitle }), el('span', { class: 'wbexp', text: S.wbExp }),
        el('button', { class: 'ib', title: S.close, onclick: () => close() }, icon('close'))),
      el('div', { class: 'pnote', text: S.wbIntro }), stat, setup,
      el('div', { class: 'prow btns' }, bFolder, bFiles),
      el('div', { class: 'pnote', text: S.wbFormats }),
      el('div', { class: 'wbprog' }, step, bar, note), acts);
    let running = false, uploaded = false;
    const errText = (e) => (S.wbE[String(e).split(':')[0]] || (S.error + e));
    function setBtns() { bFolder.disabled = bFiles.disabled = running; }
    const act = (t, a, sec) => el('button', { class: 'btn' + (sec ? ' sec' : ''), text: t, onclick: () => window.lamp.wb(a) });
    function row(state, title, hint, button) {
      return el('div', { class: 'wbrow ' + state }, el('span', { class: 'wbdot' }),
        el('div', { class: 'wbrt' }, el('b', { text: title }), hint ? el('small', { text: hint }) : null), button || null);
    }
    function renderSetup(s) {
      const p = s.pkgs, pkOk = p.docker && p.compose && p.freerdp && p.winboat;
      const miss = [!p.docker && 'Docker', !p.compose && 'Docker Compose', !p.freerdp && 'FreeRDP 3', !p.winboat && 'WinBoat'].filter(Boolean).join(', ');
      const grOk = s.group.listed && s.group.access, vmOk = s.vm.exists && s.vm.shared;
      const st = (ok, can) => ok ? 'ok' : can ? 'todo' : 'wait';
      setup.replaceChildren(
        row(st(pkOk, true), S.wbSt1, pkOk ? '' : S.wbSt1h + miss, pkOk ? null : act(S.wbInstall, 'install')),
        row(st(grOk, pkOk), S.wbSt2, grOk ? '' : (s.group.listed ? S.wbSt2r : S.wbSt2h), !grOk && s.group.listed ? act(S.wbReboot, 'reboot') : (!grOk && pkOk ? act(S.wbInstall, 'install', true) : null)),
        row(st(vmOk, grOk), S.wbSt3, vmOk ? '' : (s.vm.exists ? S.wbE.noShare : S.wbSt3h), !vmOk && grOk ? act(S.wbOpenWB, 'winboat') : null),
        row(s.apple === true ? 'ok' : s.apple === false ? 'todo' : 'wait', S.wbSt4, s.apple === true ? '' : s.apple === false ? S.wbSt4h : (vmOk ? S.wbSt4u : ''),
          vmOk && s.apple !== true ? act(S.wbInstallAM, 'installAM', s.apple === null) : null),
        row(s.apple === true ? 'info' : 'wait', S.wbSt5, S.wbSt5h, s.apple === true ? act(S.wbShow, 'show', true) : null),
        el('div', { class: 'wbfoot' },
          el('button', { class: 'lnk', text: S.wbHelp, onclick: () => window.lamp.wb('help') }),
          el('button', { class: 'lnk', text: S.wbRecheck, onclick: () => check() })));
      setup.classList.toggle('done', !!s.ready);
    }
    async function check() {
      stat.className = 'wbstat'; stat.textContent = S.wbChecking;
      const s = await window.lamp.wbStatus(); lastSt = s;
      if (s.ready) { stat.classList.add('ok'); stat.textContent = s.running ? S.wbReadyOn : S.wbReadyOff; }
      else { stat.classList.add('bad'); stat.textContent = errText(s.problem); }
      renderSetup(s);
      bFolder.disabled = bFiles.disabled = running || !s.ready;
    }
    stat.addEventListener('click', () => { if (lastSt && lastSt.ready) setup.classList.toggle('done'); });
    async function pick(kind) {
      const r = await window.lamp.wbPick(kind);
      if (r && r.error === 'busy') toast(S.wbBusy);
    }
    function update(st) {
      if (!st) return;
      card.classList.add('active');
      if (st.step === 'prepare') uploaded = false;
      if (st.step === 'setup') {
        running = !['installed', 'amInstalled'].includes(st.phase);
        step.className = 'wbstep' + (running ? '' : ' ok');
        step.textContent = S['wbP_' + st.phase] + (st.phase === 'download' ? ` ${st.pct || 0}%` : '');
        bar.classList.toggle('busy', !['download', 'installed', 'amInstalled'].includes(st.phase));
        bar.firstChild.style.width = st.phase === 'download' ? (st.pct || 0) + '%' : running ? '8%' : '100%';
        note.textContent = st.phase === 'installed' ? S.wbP_rebootNote : st.phase === 'amInstalled' ? S.wbSt5h : '';
        acts.replaceChildren(); if (st.phase === 'installed') acts.append(act(S.wbReboot, 'reboot'));
        if (!running) check();
        setBtns(); if (!box.classList.contains('open')) open();
        return;
      }
      const n = st.total ? ` ${st.step === 'copy' ? (st.copied || 0) : (st.done || 0)} / ${st.total}` : '';
      const pct = st.total ? Math.round(100 * (st.step === 'copy' ? (st.copied || 0) : (st.done || 0)) / st.total) : 0;
      bar.firstChild.style.width = (['boot', 'connect', 'start'].includes(st.step) ? 8 : pct) + '%';
      bar.classList.toggle('busy', ['boot', 'connect', 'start'].includes(st.step));
      note.textContent = st.skipped ? S.wbSkipped + st.skipped : '';
      acts.replaceChildren();
      running = !['uploading', 'error', 'stopped', 'closed', 'shown'].includes(st.step);
      if (st.step === 'error') { step.className = 'wbstep bad'; step.textContent = errText(st.error); bar.firstChild.style.width = '0%'; acts.append(bStop); check(); }
      else if (st.step === 'uploading') { uploaded = true; step.className = 'wbstep ok'; step.textContent = S.wbS_uploading + n; note.textContent = S.wbUploadNote + (st.skipped ? ' · ' + S.wbSkipped + st.skipped : ''); acts.append(bClose, bShow, bStop); memo.clear(); }
      else if (st.step === 'closed') { if (uploaded) { step.className = 'wbstep ok'; step.textContent = S.wbS_closed; note.textContent = S.wbClosedNote; } acts.append(bShow, bStop); }
      else if (st.step === 'shown') { step.className = 'wbstep ok'; step.textContent = S.wbS_shown; bar.firstChild.style.width = uploaded ? '100%' : '0%'; note.textContent = S.wbUploadNote; acts.append(bClose, bStop); }
      else if (st.step === 'stopping' || st.step === 'stopped') { step.className = 'wbstep'; step.textContent = S['wbS_' + st.step]; bar.firstChild.style.width = '0%'; if (st.step === 'stopped') check(); }
      else { step.className = 'wbstep'; step.textContent = (S['wbS_' + st.step] || st.step) + (st.step === 'prepare' || st.step === 'import' || st.step === 'copy' ? n : ''); acts.append(bCancel); }
      setBtns();
      if (!box.classList.contains('open')) open();
    }
    function open() { box.classList.add('open'); if (!running) check(); }
    function close() { box.classList.remove('open'); }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('open')) { close(); e.stopPropagation(); } }, true);
    return { open, update };
  })();

  // ======================= renderers =======================
  function card(it, opts) {
    opts = opts || {};
    const round = it.kind === 'artist';
    const art = el('div', { class: 'art' });
    const src = artUrl(it.artwork, opts.size || 280); // covers grow to ~260 px on a large window
    if (src) art.appendChild(img(src)); else art.appendChild(placeholder(it.kind));
    if (it.kind !== 'artist') art.appendChild(el('button', { class: 'play', title: S.play, onclick: (e) => { e.stopPropagation(); playItem(it); } }, icon('play')));
    return el('div', { class: 'card' + (round ? ' round' : ''), onclick: () => open(it), oncontextmenu: (e) => cardMenu(e, it) },
      art, el('div', { class: 't', text: it.name, title: it.name }), el('div', { class: 's', text: opts.sub != null ? opts.sub : (it.kind === 'playlist' ? (it.artist || '') : it.artist) }));
  }
  function open(it) {
    if (it.kind === 'artist') go('artist', { id: it.id, type: it.type, name: it.name });
    else if (it.kind === 'station') playItem(it);
    else if (it.kind === 'song') { if (it.raw && rel(it.raw, 'albums')) go('detail', { id: rel(it.raw, 'albums').data[0].id, type: rel(it.raw, 'albums').data[0].type }); else playItem(it); }
    else go('detail', { id: it.id, type: it.type });
  }
  function spinner() { return el('div', { class: 'sentinel' }, el('div', { class: 'spin' })); }

  // Paginated grid / list with infinite scroll.
  function infinite(container, firstPath, renderBatch, onEmpty) {
    const sent = spinner();
    container.after(sent);
    let next = firstPath, busy = false, count = 0;
    const io = new IntersectionObserver((ents) => { if (ents.some((e) => e.isIntersecting)) load(); }, { root: main, rootMargin: '900px' });
    async function load() {
      if (busy || !next) return;
      busy = true;
      try {
        const r = await api(next);
        const items = (r.data || []).map(norm).filter(Boolean);
        count += items.length;
        renderBatch(items);
        next = r.next || null;
      } catch (e) { next = null; container.after(el('div', { class: 'empty', text: S.error + e.message })); }
      busy = false;
      if (!next) { io.disconnect(); sent.remove(); if (!count && onEmpty) onEmpty(); }
      else if (sent.getBoundingClientRect().top < main.clientHeight + 900) setTimeout(load, 0);
    }
    io.observe(sent); load();
  }

  // ---- track list ----
  let selRow = null;
  function trackList(tracks, opts) {
    opts = opts || {};
    const wrap = el('div', { class: 'tracks' });
    const showArt = opts.art !== false;
    const showAlbum = opts.album !== false;
    wrap.appendChild(el('div', { class: 'thead' + (showAlbum ? '' : ' noalbum') },
      el('span', { text: '' }), el('span', { text: S.title }), el('span', { text: S.artist }), showAlbum ? el('span', { class: 'album', text: S.album }) : null, el('span', { style: 'text-align:right', text: S.time })));
    const list = el('div');
    wrap.appendChild(list);
    const all = [];
    // own, editable library playlist: rows get "Remove from Playlist"
    const ownPl = opts.ctx && typeof opts.ctx === 'object' && opts.ctx.kind === 'playlist' && opts.ctx.lib &&
      (opts.ctx.canEdit || myPlaylists.some((p) => p.id === opts.ctx.id && p.canEdit)) ? opts.ctx : null;
    function drop(row, t) {
      const i = all.indexOf(t); if (i >= 0) all.splice(i, 1);
      if (selRow === row) selRow = null;
      row.remove();
      if (opts.onChange) opts.onChange();
    }
    function add(items) {
      const frag = document.createDocumentFragment();
      for (const t of items) {
        if (t.kind !== 'song') continue;
        const idx = all.length; all.push(t);
        const n = el('div', { class: 'n' });
        if (showArt) { const src = artUrl(t.artwork, 40); n.appendChild(src ? img(src, 'ok') : el('div', { style: 'width:34px;height:34px;border-radius:4px;overflow:hidden' }, placeholder('song'))); }
        else n.appendChild(el('span', { text: String(t.track || idx + 1) }));
        n.appendChild(el('span', { class: 'pb' }, icon('play')));
        const row = el('div', { class: 'tr' + (showArt ? '' : ' txt') + (showAlbum ? '' : ' noalbum'), 'data-id': t.id, 'data-cid': t.catalogId || '' },
          n,
          el('div', { class: 'c title', title: t.name }, t.name, t.explicit ? el('span', { class: 'exp', text: 'E' }) : null),
          el('div', { class: 'c artist' + (t.artist ? ' link' : ''), text: t.artist, title: t.artist, onclick: (e) => { if (!t.artist) return; e.stopPropagation(); goArtistOf(t, e); } }),
          showAlbum ? el('div', { class: 'c album link', text: t.album, title: t.album, onclick: (e) => { e.stopPropagation(); goAlbumOf(t); } }) : null,
          el('div', { class: 'd' }, love.button(t, opts.loved ? () => unloveRow(row, t) : null),
            opts.loved ? el('button', { class: 'rmx', title: S.unlove, onclick: (e) => { e.stopPropagation(); unloveRow(row, t); } }, icon('close')) : null,
            el('span', { text: t.duration ? fmt(t.duration / 1000) : '' })));
        row.addEventListener('click', (e) => { select(row); if (e.target.closest('.pb')) playList(all, all.indexOf(t), opts.ctx); });
        row.addEventListener('dblclick', () => playList(all, all.indexOf(t), opts.ctx));
        row.addEventListener('contextmenu', (e) => { select(row); trackMenu(e, t, ownPl && t.lib ? () => removeFromPlaylist(t, ownPl, () => drop(row, t)) : null, opts.loved ? () => unloveRow(row, t) : null); });
        frag.appendChild(row);
      }
      list.appendChild(frag);
      love.check(items);
      refreshNowMarks();
    }
    // Loved page: the row goes away at once; Undo puts it back where it was and loves the song again
    function unloveRow(row, t) {
      const next = row.nextSibling, i = all.indexOf(t);
      drop(row, t);
      love.set(t, false, () => { if (i >= 0) all.splice(Math.min(i, all.length), 0, t); list.insertBefore(row, next && next.parentNode === list ? next : null); if (opts.onChange) opts.onChange(); love.set(t, true); });
    }
    function select(row) { if (selRow) selRow.classList.remove('sel'); selRow = row; row.classList.add('sel'); }
    return { node: wrap, list, add, all };
  }

  // ======================= views =======================
  ROUTES.home = (node) => {
    head(S.home, node);
    const pad = el('div', { class: 'pad' }); node.appendChild(pad);
    const shelf = (title, items) => {
      if (!items || !items.length) return;
      const row = el('div', { class: 'row' }, items.map((i) => card(i)));
      pad.appendChild(el('div', { class: 'section' }, el('h2', { text: title }), row));
    };
    // each shelf shows as soon as its own answer arrives (recommendations are often the slowest),
    // in a fixed order: recently played, heavy rotation, recommendations
    const sp = spinner(); pad.appendChild(sp);
    const slots = [el('div'), el('div'), el('div')]; slots.forEach((x) => pad.insertBefore(x, sp));
    const fill = (slot, title, items) => {
      if (!items || !items.length) return;
      slot.appendChild(el('div', { class: 'section' }, el('h2', { text: title }), el('div', { class: 'row' }, items.map((i) => card(i)))));
    };
    const first = () => { if (!homeMarked) { homeMarked = true; mark('home shown'); } };
    const jobs = [
      api('/v1/me/recent/played?limit=10').then((r) => { fill(slots[0], S.recentlyPlayed, (r.data || []).map(norm)); first(); }),
      api('/v1/me/history/heavy-rotation?limit=10').then((r) => { fill(slots[1], S.heavy, (r.data || []).map(norm)); first(); }),
      api('/v1/me/recommendations?limit=10').then((r) => {
        for (const g of r.data || []) {
          const a = g.attributes || {};
          fill(slots[2], (a.title && a.title.stringForDisplay) || S.madeForYou, ((rel(g, 'contents') || {}).data || []).map(norm));
        }
        first();
      })
    ];
    Promise.allSettled(jobs).then(() => {
      sp.remove();
      if (!pad.querySelector('.section')) pad.appendChild(el('div', { class: 'empty', text: S.empty }));
    });
  };

  ROUTES.radio = (node) => {
    head(S.radio, node);
    const pad = el('div', { class: 'pad' }); node.appendChild(pad);
    const sp = spinner(); pad.appendChild(sp);
    (async () => {
      const [mine, live] = await Promise.allSettled([
        api(cat('/stations?filter[identity]=personal')),
        api(cat('/stations?filter[featured]=apple-music-live-radio'))
      ]);
      sp.remove();
      const items = [...((mine.value && mine.value.data) || []), ...((live.value && live.value.data) || [])].map(norm);
      if (!items.length) pad.appendChild(el('div', { class: 'empty', text: S.empty }));
      else pad.appendChild(el('div', { class: 'section' }, el('h2', { text: S.stations }), el('div', { class: 'grid' }, items.map((i) => card(i, { sub: i.artist || S.radio })))));
    })();
  };

  function gridView(title, path, cardOpts, countKey) {
    return (node) => {
      const hh = head(title, node); if (countKey) headCount(hh, countKey);
      const pad = el('div', { class: 'pad' }); node.appendChild(pad);
      const grid = el('div', { class: 'grid' }); pad.appendChild(grid);
      if (countKey) headFilter(hh, grid);
      infinite(grid, path, (items) => { const f = document.createDocumentFragment(); items.forEach((i) => f.appendChild(card(i, cardOpts))); grid.appendChild(f); },
        () => pad.appendChild(el('div', { class: 'empty', text: S.empty })));
    };
  }
  // Songs added from a computer and matched to the catalog (e.g. by Sync with iPhone) can sit in the library
  // without a library-album entry; music.apple.com still shows them as albums, built from the songs. The
  // library index below holds the library albums plus such "song albums" (each with the date it was added),
  // for Albums, Recently Added and the artist page. It is rebuilt after a minute.
  const songAlbums = new Map();
  async function allPages(first, cap) {
    const out = []; let next = first;
    while (next && out.length < cap) { const r = await api(next, { fresh: true }); out.push(...(r.data || [])); next = r.next || null; }
    return out;
  }
  const lkey = (x) => String(x || '').trim().toLowerCase();
  // The index is kept in IndexedDB, so Albums, Recently Added and the artist page show it at once after a
  // start. A cheap signature (album and song totals, newest added item) is checked in the background and the
  // whole library is read again only when it changed, or when the saved copy is older than a day.
  let libIdx = null, libIdxAt = 0, libSig = '', libBusy = null;
  const idb = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('lamp-library', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result); r.onerror = () => { dbp = null; rej(r.error); };
    }));
    const tx = (mode, fn) => open().then((db) => new Promise((res, rej) => {
      const t = db.transaction('kv', mode); const q = fn(t.objectStore('kv'));
      t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error);
    }));
    return { get: (k) => tx('readonly', (st) => st.get(k)), put: (k, v) => tx('readwrite', (st) => st.put(v, k)) };
  })();
  const IDX_KEY = 'index';                        // sign-out clears the whole storage, IndexedDB included
  const hashStr = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
  function buildIndex(albums, songs) {
    const names = new Set(albums.map((r) => lkey(r.attributes && r.attributes.name)));
    const groups = new Map();
    for (const r of songs) {
      const a = r.attributes || {};
      if (!a.albumName || names.has(lkey(a.albumName))) continue;
      const g = groups.get(a.albumName) || { songs: [], artists: new Map() };
      g.songs.push(r); g.artists.set(a.artistName, (g.artists.get(a.artistName) || 0) + 1);
      groups.set(a.albumName, g);
    }
    const extra = [];
    for (const [name, g] of groups) {
      const artist = [...g.artists.entries()].sort((x, y) => y[1] - x[1])[0][0] || '';
      const sorted = g.songs.slice().sort((x, y) => ((x.attributes.discNumber || 1) - (y.attributes.discNumber || 1)) || ((x.attributes.trackNumber || 0) - (y.attributes.trackNumber || 0)));
      const id = 'sa.' + hashStr(name) + '.' + encodeURIComponent(name).slice(0, 40);   // stable across rebuilds
      const a0 = sorted[0].attributes;
      const added = sorted.reduce((m, r) => (r.attributes.dateAdded && r.attributes.dateAdded > m ? r.attributes.dateAdded : m), '');
      songAlbums.set(id, { name, artist, songs: sorted, artwork: a0.artwork, date: a0.releaseDate || '', genre: (a0.genreNames || [])[0] || '' });
      extra.push({ id, type: 'lamp-song-album', kind: 'album', lib: true, name, artist, artwork: a0.artwork, count: sorted.length, added, raw: null, date: a0.releaseDate || '', genre: (a0.genreNames || [])[0] || '' });
    }
    return { albums: albums.map(norm).filter(Boolean), extra, songs };
  }
  async function libSignature() {
    const one = (u) => api(lib(u), { fresh: true }).catch(() => ({}));
    const [a, s, r] = await Promise.all([one('/albums?limit=1'), one('/songs?limit=1'), one('/recently-added?limit=1')]);
    const tot = (x) => (x.meta && x.meta.total != null ? x.meta.total : '?');
    return [tot(a), tot(s), ((r.data || [])[0] || {}).id || ''].join('|');
  }
  // reads the library again when the signature changed (or always with force); resolves to the new index or null
  function refreshIndex(force) {
    if (libBusy) return libBusy;
    libBusy = (async () => {
      const sig = await libSignature();
      if (!force && sig === libSig) return null;
      const [albums, songs] = await Promise.all([allPages(lib('/albums?limit=100'), 5000), allPages(lib('/songs?limit=100'), 20000)]);
      const ix = buildIndex(albums, songs);
      libSig = sig; libIdx = Promise.resolve(ix); libIdxAt = Date.now();
      idb.put(IDX_KEY, { sig, at: Date.now(), albums, songs }).catch((e) => console.warn('index save', e));
      return ix;
    })().finally(() => { libBusy = null; });
    return libBusy;
  }
  function libraryIndex() {
    if (libIdx && Date.now() - libIdxAt < 60000) return libIdx;
    if (libIdx) { libIdxAt = Date.now(); refreshIndex(false).catch(() => {}); return libIdx; }   // serve, check in the background
    libIdxAt = Date.now();
    libIdx = (async () => {
      const c = await idb.get(IDX_KEY).catch(() => null);
      if (c && Array.isArray(c.albums) && Array.isArray(c.songs)) {
        libSig = c.sig || '';
        refreshIndex(Date.now() - (c.at || 0) > 86400000).catch(() => {});
        return buildIndex(c.albums, c.songs);
      }
      return (await refreshIndex(true)) || libIdx;
    })();
    libIdx.catch(() => { libIdx = null; });
    return libIdx;
  }
  const addedOf = (it) => (it.raw && it.raw.attributes && (it.raw.attributes.dateAdded || it.raw.attributes.lastModifiedDate)) || it.added || '';

  // Recently Added: Apple's list plus the song albums, newest first.
  ROUTES.recent = (node) => {
    head(S.recent, node);
    const pad = el('div', { class: 'pad' }); node.appendChild(pad);
    const grid = el('div', { class: 'grid' }); pad.appendChild(grid);
    const sp = spinner(); pad.appendChild(sp);
    // Apple's list shows first; the song albums join it (in date order) when the library index is ready
    let items = [], extra = [];
    const paint = () => {
      const seen = new Set(items.map((i) => lkey(i.name)));
      const oldest = items.length >= 25 ? items.map(addedOf).filter(Boolean).sort()[0] || '' : '';
      const all = items.concat(extra.filter((x) => !seen.has(lkey(x.name)) && (!oldest || x.added >= oldest)));
      all.sort((x, y) => (addedOf(y) > addedOf(x) ? 1 : addedOf(y) < addedOf(x) ? -1 : 0));
      grid.textContent = ''; pad.querySelectorAll('.empty').forEach((e) => e.remove());
      if (!all.length) { pad.appendChild(el('div', { class: 'empty', text: S.empty })); return; }
      const f = document.createDocumentFragment(); all.forEach((i) => f.appendChild(card(i))); grid.appendChild(f);
    };
    const pIdx = libraryIndex().then((idx) => { extra = idx.extra; }).catch(() => {});
    api(lib('/recently-added?limit=25'), { fresh: true }).catch(() => ({ data: [] })).then((rec) => {
      items = (rec.data || []).map(norm).filter(Boolean);
      sp.remove(); if (items.length) paint();
      return pIdx;
    }).then(() => { sp.remove(); if (extra.length || !items.length) paint(); });
  };

  // Albums: Apple's list (scrolls on) plus the song albums at the end.
  ROUTES.albums = (node) => {
    const hA = head(S.albums, node); headCount(hA, 'albums');
    const pad = el('div', { class: 'pad' }); node.appendChild(pad);
    const grid = el('div', { class: 'grid' }); pad.appendChild(grid);
    headFilter(hA, grid);
    infinite(grid, lib('/albums?limit=100'), (items) => {
      const f = document.createDocumentFragment(); items.forEach((i) => f.appendChild(card(i))); grid.appendChild(f);
    }, () => { if (!grid.children.length) pad.appendChild(el('div', { class: 'empty', text: S.empty })); });
    libraryIndex().then((idx) => {
      idx.extra.forEach((x) => grid.appendChild(card(x)));
      countExtra.albums = idx.extra.length; showCount('albums');
    }).catch((e) => console.warn('song albums', e));
  };
  ROUTES.artists = gridView(S.artists, lib('/artists?limit=100&include=catalog'), { sub: '', size: 280 }, 'artists');

  ROUTES.songs = (node) => {
    const hS = head(S.songs, node); headCount(hS, 'songs');
    const tl = trackList([], { ctx: 'library-songs' });
    node.appendChild(tl.node);
    headFilter(hS, tl.list);
    infinite(tl.list, lib('/songs?limit=100&include=albums'), tl.add, () => tl.node.appendChild(el('div', { class: 'empty', text: S.empty })));
  };

  function songAlbumView(node, args) {
    const sa = songAlbums.get(args.id);
    head(sa ? '' : S.albums, node);
    if (!sa) { node.appendChild(el('div', { class: 'empty', text: S.empty })); return; }
    const it = { id: args.id, type: 'lamp-song-album', kind: 'album', lib: true, name: sa.name, artist: sa.artist, artwork: sa.artwork };
    const tl = trackList([], { ctx: 'library-songs' });
    const a300 = artUrl(sa.artwork, 300);
    if (a300) { node.classList.add('m3'); node.insertBefore(el('div', { class: 'pagebg', style: `--cover:url("${a300}")` }), node.firstChild); }
    const meta = [sa.genre, sa.date ? String(sa.date).slice(0, 4) : ''].filter(Boolean).join(' · ');
    node.appendChild(el('div', { class: 'hero' },
      el('div', { class: 'art' }, a300 ? img(a300, 'ok') : placeholder('album')),
      el('div', { class: 'info' },
        el('div', { class: 'kick', text: S.albumK + (sa.date ? ' · ' + String(sa.date).slice(0, 4) : '') }),
        el('h1', { text: sa.name }), sa.artist ? el('div', { class: 'by', text: sa.artist }) : null,
        meta ? el('div', { class: 'meta', text: meta }) : el('div', { class: 'meta' }),
        el('div', { class: 'btns' },
          el('button', { class: 'btn', onclick: () => playList(tl.all, 0, null, false) }, icon('play'), S.play),
          el('button', { class: 'btn sec', onclick: () => playList(tl.all, 0, null, true) }, icon('shuffle'), S.shuffle)))));
    node.appendChild(tl.node);
    tl.add(sa.songs.map(norm));
    const ms = tl.all.reduce((x, t) => x + (t.duration || 0), 0);
    node.appendChild(el('div', { class: 'foot', text: `${S.songsN(tl.all.length)}, ${Math.round(ms / 60000)}${S.min}` }));
    void it;
  }
  ROUTES.detail = (node, args) => {
    if (args.type === 'lamp-song-album') return songAlbumView(node, args);
    // Home / search show your own playlists by their catalog id (pl.u-…): open the library copy instead,
    // so its songs are library songs and the playlist can be edited (Remove from Playlist).
    if (!String(args.type || '').startsWith('library-') && String(args.id).startsWith('pl.')) {
      const own = myPlaylists.find((p) => ((p.raw && p.raw.attributes && p.raw.attributes.playParams) || {}).globalId === args.id);
      if (own) args = { ...args, id: own.id, type: own.type };
    }
    const isLib = String(args.type || '').startsWith('library-') || /^[lpi]\./.test(args.id);
    const kind = kindOf(args.type) || (args.id.startsWith('p.') || args.id.startsWith('pl.') ? 'playlist' : 'album');
    const base = isLib ? lib(`/${kind}s/${args.id}`) : cat(`/${kind}s/${args.id}`);
    const h = head('', node);
    const sp = spinner(); node.appendChild(sp);
    (async () => {
      let r;
      try { r = await api(base + (kind === 'album' ? '?include=tracks,artists' : '?include=tracks')); } catch (e) { sp.remove(); node.appendChild(el('div', { class: 'empty', text: S.error + e.message })); return; }
      sp.remove();
      const raw = (r.data || [])[0]; if (!raw) return;
      const it = norm(raw);
      h.querySelector('h1').textContent = '';
      const tr = rel(raw, 'tracks') || { data: [] };
      const tl = trackList([], { art: kind === 'playlist', album: kind === 'playlist', ctx: it, onChange: () => updFoot() });
      const artistRel = rel(raw, 'artists');
      const artistRef = artistRel && artistRel.data && artistRel.data[0];
      const total = it.count || (tr.data || []).length;
      const meta = [it.genre, it.date ? String(it.date).slice(0, 4) : ''].filter(Boolean).join(' · ');
      const a300 = artUrl(it.artwork, 300);
      // Dock: a big blurred copy of the cover behind the header AND the first rows, fading into the page (no hard edge)
      if (a300) {
        node.classList.add('m3');
        node.insertBefore(el('div', { class: 'pagebg', style: `--cover:url("${a300}")` }), node.firstChild);
      }
      const hero = el('div', { class: 'hero' },
        el('div', { class: 'art' }, a300 ? img(a300, 'ok') : placeholder(kind)),
        el('div', { class: 'info' },
          el('div', { class: 'kick', text: (kind === 'playlist' ? S.playlistK : S.albumK) + (it.date ? ' · ' + String(it.date).slice(0, 4) : '') }),
          el('h1', { text: it.name }),
          it.artist ? el('div', { class: 'by', text: it.artist, onclick: () => { if (artistRef) go('artist', { id: artistRef.id, type: artistRef.type, name: it.artist }); } }) : null,
          meta ? el('div', { class: 'meta', text: meta }) : el('div', { class: 'meta' }),
          it.desc ? el('div', { class: 'desc', text: stripHtml(it.desc) }) : null,
          el('div', { class: 'btns' },
            el('button', { class: 'btn', onclick: () => playList(tl.all, 0, it, false) }, icon('play'), S.play),
            el('button', { class: 'btn sec', onclick: () => playList(tl.all, 0, it, true) }, icon('shuffle'), S.shuffle),
            !it.lib ? el('button', { class: 'btn sec', onclick: () => addToLibrary(it) }, '+ ' + S.addLib) : null)));
      node.appendChild(hero);
      node.appendChild(tl.node);
      tl.add((tr.data || []).map(norm));
      const footer = el('div', { class: 'foot' });
      node.appendChild(footer);
      const updFoot = () => { const ms = tl.all.reduce((s, t) => s + (t.duration || 0), 0); footer.textContent = `${S.songsN(tl.all.length)}, ${Math.round(ms / 60000)}${S.min}`; };
      updFoot();
      if (tr.next) {
        const holder = el('div'); tl.list.after(holder);
        infinite(holder, tr.next, (items) => { tl.add(items); updFoot(); });
      }
      void total;
    })();
  };
  function stripHtml(s) { const d = document.createElement('template'); d.innerHTML = s; return d.content.textContent || ''; }

  ROUTES.artist = (node, args) => {
    head(args.name || '', node);
    const pad = el('div', { class: 'pad' }); node.appendChild(pad);
    const sp = spinner(); pad.appendChild(sp);
    const isLib = String(args.type || '').startsWith('library-') || args.id.startsWith('r.');
    (async () => {
      try {
        let catId = isLib ? null : args.id;
        if (isLib) {
          // your albums of this artist, from the library index (the artists/{id}/albums endpoint answers 404
          // for artists you only have songs of, and misses albums that exist only through their songs)
          const albums = el('div', { class: 'grid' });
          const sec = el('div', { class: 'section' }, el('h2', { text: S.inLibrary }), albums);
          pad.appendChild(sec);
          const who = lkey(args.name);
          libraryIndex().then((idx) => {
            const mine = idx.albums.concat(idx.extra).filter((i) => who && lkey(i.artist).includes(who));
            if (!mine.length) { sec.remove(); return; }
            mine.forEach((i) => albums.appendChild(card(i, { sub: i.date ? String(i.date).slice(0, 4) : '' })));
          }).catch(() => sec.remove());
          try { const c = await api(lib(`/artists/${args.id}/catalog`)); catId = c.data && c.data[0] && c.data[0].id; } catch (_) {}
        }
        if (catId) {
          const r = await api(cat(`/artists/${catId}?views=top-songs,full-albums,singles`));
          const a = r.data && r.data[0]; const v = (a && a.views) || {};
          const top = ((v['top-songs'] || {}).data || []).map(norm);
          if (top.length) {
            const tl = trackList([], { album: true, ctx: 'artist-top' });
            pad.appendChild(el('div', { class: 'section' }, el('h2', { text: S.topSongs })));
            tl.node.style.padding = '0'; pad.appendChild(tl.node); tl.add(top.slice(0, 10));
          }
          for (const [k, title] of [['full-albums', S.fullAlbums], ['singles', S.singles]]) {
            const items = ((v[k] || {}).data || []).map(norm);
            if (items.length) pad.appendChild(el('div', { class: 'section' }, el('h2', { text: title }), el('div', { class: 'grid' }, items.map((i) => card(i, { sub: i.date ? String(i.date).slice(0, 4) : '' })))));
          }
        }
      } catch (e) { pad.appendChild(el('div', { class: 'empty', text: S.error + e.message })); }
      sp.remove();
    })();
  };

  let searchScope = localStorage.getItem('lamp.scope') || 'catalog';
  ROUTES.search = (node, args) => {
    if (args.adv) return advSearch(node, args);
    head(`${S.search}: „${args.q}”`, node);
    const chips = el('div', { class: 'chips' });
    const pad = el('div', { class: 'pad' });
    node.append(chips, pad);
    const mkChip = (scope, label) => el('button', { class: 'chip' + (searchScope === scope ? ' on' : ''), text: label, onclick: () => { searchScope = scope; localStorage.setItem('lamp.scope', scope); stack[stack.length - 1].node = null; show(stack[stack.length - 1], true); } });
    chips.append(mkChip('catalog', S.appleMusic), mkChip('library', S.inLibrary), advChip(args));
    const sp = spinner(); pad.appendChild(sp);
    (async () => {
      try {
        let res;
        if (searchScope === 'library') {
          const r = await api(lib('/search'), { params: { term: args.q, types: 'library-songs,library-albums,library-artists,library-playlists', limit: 25 } });
          const g = r.results || {};
          res = { songs: g['library-songs'], albums: g['library-albums'], artists: g['library-artists'], playlists: g['library-playlists'] };
        } else {
          const r = await api(cat('/search'), { params: { term: args.q, types: 'songs,albums,artists,playlists', limit: 20 } });
          res = r.results || {};
        }
        sp.remove();
        let any = false;
        const songs = ((res.songs || {}).data || []).map(norm);
        if (songs.length) { any = true; const tl = trackList([], { ctx: 'search' }); tl.node.style.padding = '0'; pad.appendChild(el('div', { class: 'section' }, el('h2', { text: S.songs }))); pad.appendChild(tl.node); tl.add(songs); }
        for (const [k, title] of [['artists', S.artists], ['albums', S.albums], ['playlists', S.playlists]]) {
          const items = ((res[k] || {}).data || []).map(norm);
          if (items.length) { any = true; pad.appendChild(el('div', { class: 'section' }, el('h2', { text: title }), el('div', { class: 'row' }, items.map((i) => card(i))))); }
        }
        if (!any) pad.appendChild(el('div', { class: 'empty', text: S.noResults }));
      } catch (e) { sp.remove(); pad.appendChild(el('div', { class: 'empty', text: S.error + e.message })); }
    })();
  };
  // ---- Advanced search: fields over the saved library index (all of it) or over Apple Music results ----
  const nz = (x) => String(x || '').toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  const ADV0 = { artist: '', album: '', song: '', genre: '', from: '', to: '', show: 'all', loved: false };
  let advF = (() => { try { return Object.assign({}, ADV0, JSON.parse(localStorage.getItem('lamp.adv') || '{}')); } catch (_) { return Object.assign({}, ADV0); } })();
  const saveAdv = () => { try { localStorage.setItem('lamp.adv', JSON.stringify(advF)); } catch (_) {} };
  function advChip(args) {
    return el('button', { class: 'chip advchip' + (args.adv ? ' on' : ''), onclick: () => openAdv(!args.adv) }, icon('tune'), S.adv);
  }
  function openAdv(on) {
    const top = stack[stack.length - 1];
    if (top && top.route === 'search') { top.args.adv = on; top.node = null; show(top, true); }
    else go('search', { q: qInput.value.trim(), adv: on });
  }
  // what one item (song or album, as norm() gives it) says for the filters
  const yearOf = (it) => { const d = it.date || (it.raw && it.raw.attributes && it.raw.attributes.releaseDate) || ''; return /^\d{4}/.test(d) ? +d.slice(0, 4) : 0; };
  const genresOf = (it) => { const g = (it.raw && it.raw.attributes && it.raw.attributes.genreNames) || []; return (g.length ? g : [it.genre]).filter(Boolean); };
  function advMatch(it, f, words) {
    const song = it.kind === 'song';
    if (f.artist && !nz(it.artist).includes(nz(f.artist))) return false;
    if (f.album && !nz(song ? it.album : it.name).includes(nz(f.album))) return false;
    if (f.song && (!song || !nz(it.name).includes(nz(f.song)))) return false;
    if (f.genre && !genresOf(it).some((g) => nz(g).includes(nz(f.genre)))) return false;
    const y = yearOf(it);
    if (f.from && !(y && y >= +f.from)) return false;
    if (f.to && !(y && y <= +f.to)) return false;
    if (words && words.length) { const hay = nz([it.name, it.artist, it.album].join(' ')); if (!words.every((w) => hay.includes(w))) return false; }
    return true;
  }
  const advActive = (f) => !!(f.artist || f.album || f.song || f.genre || f.from || f.to || f.loved);
  function advSearch(node, args) {
    const q = (args.q || '').trim();
    head(q ? `${S.search}: „${q}”` : S.advTitle, node);
    const chips = el('div', { class: 'chips' });
    const mkChip = (scope, label) => el('button', { class: 'chip' + (searchScope === scope ? ' on' : ''), text: label, onclick: () => { searchScope = scope; localStorage.setItem('lamp.scope', scope); openAdv(true); } });
    chips.append(mkChip('catalog', S.appleMusic), mkChip('library', S.inLibrary), advChip(args));
    const f = Object.assign({}, advF);
    const field = (k, label, attrs) => {
      const i = el('input', Object.assign({ type: 'text', value: f[k] || '', placeholder: S.fAny, spellcheck: 'false', 'data-f': k }, attrs || {}));
      i.addEventListener('input', () => { f[k] = i.value.trim(); });
      i.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
      return el('label', { class: 'af' }, el('span', { text: label }), i);
    };
    const dl = el('datalist', { id: 'advgenres' });
    const sel = el('select', { 'data-f': 'show', onchange: () => { f.show = sel.value; } },
      ...[['all', S.showAll], ['songs', S.showSongs], ['albums', S.showAlbums]].map(([v, t]) => { const o = el('option', { value: v, text: t }); if (f.show === v) o.selected = true; return o; }));
    const cb = el('input', { type: 'checkbox', 'data-f': 'loved', onchange: () => { f.loved = cb.checked; } }); cb.checked = !!f.loved;
    const panel = el('div', { class: 'advpanel' },
      field('artist', S.fArtist), field('album', S.fAlbum), field('song', S.fSong), field('genre', S.fGenre, { list: 'advgenres' }),
      field('from', S.fFrom, { type: 'number', min: '1900', max: '2100' }), field('to', S.fTo, { type: 'number', min: '1900', max: '2100' }),
      el('label', { class: 'af' }, el('span', { text: S.fShow }), sel),
      el('label', { class: 'af chk' }, cb, el('span', { text: S.fLoved })),
      dl,
      el('div', { class: 'aact' },
        el('button', { class: 'btn sec', text: S.fClear, onclick: () => { advF = Object.assign({}, ADV0); saveAdv(); openAdv(true); } }),
        el('button', { class: 'btn', text: S.fGo, onclick: () => run() })));
    const tags = el('div', { class: 'advtags' });
    const pad = el('div', { class: 'pad' });
    node.append(chips, el('div', { class: 'advwrap' }, panel, tags), pad);
    libraryIndex().then((idx) => {
      const gs = new Set();
      for (const r of idx.songs || []) for (const g of ((r.attributes || {}).genreNames || [])) if (g !== 'Music' && g !== 'Muzyka') gs.add(g);
      [...gs].sort((a, b) => a.localeCompare(b)).forEach((g) => dl.appendChild(el('option', { value: g })));
    }).catch(() => {});
    function run() { advF = Object.assign({}, f); saveAdv(); openAdv(true); }
    // active filters as tags with ×
    const lbl = { artist: S.fArtist, album: S.fAlbum, song: S.fSong, genre: S.fGenre };
    const tag = (text, clear) => tags.appendChild(el('span', { class: 'tag' }, text, el('button', { class: 'tx', title: S.fClear, onclick: () => { clear(); saveAdv(); openAdv(true); } }, '×')));
    for (const k of ['artist', 'album', 'song', 'genre']) if (advF[k]) tag(`${lbl[k]}: ${advF[k]}`, () => { advF[k] = ''; });
    if (advF.from || advF.to) tag(`${advF.from || '…'}–${advF.to || '…'}`, () => { advF.from = advF.to = ''; });
    if (advF.loved) tag(S.fLoved, () => { advF.loved = false; });
    const F = advF, words = nz(q).split(/\s+/).filter(Boolean);
    if (!q && !advActive(F)) { pad.appendChild(el('div', { class: 'empty', text: S.advNeed })); return; }
    const sp = spinner(); pad.appendChild(sp);
    (async () => {
      try {
        let songs = [], albums = [];
        if (searchScope === 'library') {
          const idx = await libraryIndex();
          if (F.show !== 'albums') songs = (idx.songs || []).map(norm).filter((t) => t && t.kind === 'song' && advMatch(t, F, words));
          if (F.show !== 'songs' && !F.song && !F.loved) albums = (idx.albums || []).concat(idx.extra || []).filter((a) => a && advMatch(a, F, words));
        } else {
          const term = [q, F.artist, F.album, F.song].filter(Boolean).join(' ');
          if (!term) { sp.remove(); pad.appendChild(el('div', { class: 'empty', text: S.advNeed })); return; }
          const types = F.show === 'songs' || F.song ? 'songs' : F.show === 'albums' ? 'albums' : 'songs,albums';
          const pages = await Promise.all([0, 25, 50, 75].map((offset) => api(cat('/search'), { params: { term, types, limit: 25, offset } }).catch(() => ({}))));
          const seen = new Set();
          for (const r of pages) for (const k of ['songs', 'albums']) for (const x of (((r.results || {})[k] || {}).data || [])) {
            if (seen.has(x.id)) continue; seen.add(x.id);
            const it = norm(x); if (!it || !advMatch(it, F, null)) continue;
            (it.kind === 'song' ? songs : albums).push(it);
          }
          pad.appendChild(el('div', { class: 'pnote advnote', text: S.advCat }));
        }
        if (F.loved && songs.length) {
          // the Loved list (Apple's Favourite Songs playlist) is the truth; asking ratings song by song misses most
          const ks = new Set(); await love.all((b) => b.forEach((t) => ks.add(love.keyOf(t)))).catch(() => {});
          songs = songs.filter((t) => ks.has(love.keyOf(t)) || love.is(t));
        }
        sp.remove();
        if (!songs.length && !albums.length) { pad.appendChild(el('div', { class: 'empty', text: S.noResults })); return; }
        if (albums.length) pad.appendChild(el('div', { class: 'section' }, el('h2', { text: `${S.albums} · ${albums.length}` }), el('div', { class: 'row' }, albums.slice(0, 60).map((i) => card(i)))));
        if (songs.length) {
          const MAX = 500, tl = trackList([], { ctx: 'search' }); tl.node.style.padding = '0';
          pad.appendChild(el('div', { class: 'section' }, el('h2', { text: `${S.songs} · ${songs.length}` })));
          pad.appendChild(tl.node); tl.add(songs.slice(0, MAX));
          if (songs.length > MAX) pad.appendChild(el('div', { class: 'empty', text: S.moreRows(songs.length - MAX) }));
        }
      } catch (e) { sp.remove(); pad.appendChild(el('div', { class: 'empty', text: S.error + e.message })); }
    })();
  }

  // ---- Statistics: listening history kept by this app (Apple's API has no play counts) ----
  // A play is written when the song changes (or the window closes) after 30 s, or half of a shorter song.
  const hist = (() => {
    let cur = null, last = 0, wasPlaying = false;
    function flush() {
      if (!cur) return;
      const need = Math.min(30000, (cur.dur || 60000) / 2);
      if (cur.ms >= need && window.lamp.histAdd) window.lamp.histAdd({ at: cur.at, id: cur.id, cid: cur.cid, title: cur.title, artist: cur.artist, album: cur.album, art: cur.art, ms: cur.ms, dur: cur.dur });
      cur = null;
    }
    function tick(i, playing, pos) {
      const now = Date.now(), key = i ? (i.id || i.catalogId || i.title) : null;
      // a new song, or the same one started again (repeat one)
      if (cur && (cur.key !== key || (cur.pos - pos > 10 && pos < 3))) flush();
      let fresh = false;
      if (!cur && i) { fresh = true; cur = { key, at: now, id: i.id, cid: i.catalogId, title: i.title, artist: i.artist, album: i.album, art: (i.artwork && (i.artwork.url || i.artwork)) || '', ms: 0, dur: i.durationMs || 0, pos: 0 }; }
      if (cur && !fresh && wasPlaying && playing) cur.ms += Math.min(5000, now - last);   // time since the last event, while playing
      if (cur) cur.pos = pos || 0;
      last = now; wasPlaying = playing;
    }
    window.addEventListener('beforeunload', flush);
    return { tick, flush };
  })();
  let statsP = localStorage.getItem('lamp.statsP') || '30';
  const hm = (ms) => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}${S.min}` : `${m}${S.min}`; };
  ROUTES.stats = (node) => {
    head(S.stats, node);
    const chips = el('div', { class: 'chips' });
    const pad = el('div', { class: 'pad stats' });
    node.append(chips, pad);
    const redo = () => { const top = stack[stack.length - 1]; top.node = null; show(top, true); };
    for (const [v, t] of [['7', S.p7], ['30', S.p30], ['365', S.pYear], ['all', S.pAll]])
      chips.appendChild(el('button', { class: 'chip' + (statsP === v ? ' on' : ''), text: t, onclick: () => { statsP = v; localStorage.setItem('lamp.statsP', v); redo(); } }));
    const sp = spinner(); pad.appendChild(sp);
    (window.lamp.histGet ? window.lamp.histGet() : Promise.resolve([])).then((all) => {
      sp.remove();
      const now = Date.now(), from = statsP === 'all' ? 0 : now - (+statsP) * 86400000;
      const rows = (all || []).filter((r) => r && r.at >= from);
      if (prefs.get().history === false) pad.appendChild(el('div', { class: 'pnote', text: S.stOff }));
      if (!rows.length) { pad.appendChild(el('div', { class: 'empty', text: S.stEmpty })); }
      else {
        const sk = (r) => r.cid || r.id || nz(r.title + '|' + r.artist);
        const tot = rows.reduce((x, r) => x + (r.ms || 0), 0);
        const songs = new Map(), artists = new Map(), albums = new Map();
        for (const r of rows) {
          const k = sk(r); const s = songs.get(k) || { r, n: 0 }; s.n++; s.r = r; songs.set(k, s);
          if (r.artist) { const a = artists.get(nz(r.artist)) || { name: r.artist, ms: 0, n: 0 }; a.ms += r.ms || 0; a.n++; artists.set(nz(r.artist), a); }
          if (r.album) { const ak = nz(r.album + '|' + r.artist); const a = albums.get(ak) || { r, n: 0 }; a.n++; albums.set(ak, a); }
        }
        const card2 = (v, t) => el('div', { class: 'stcard' }, el('b', { text: v }), el('span', { text: t }));
        pad.appendChild(el('div', { class: 'stcards' }, card2(hm(tot), S.stTime), card2(String(rows.length), S.stPlays), card2(String(songs.size), S.stSongs), card2(String(artists.size), S.stArtists)));
        const thumb = (r) => { const src = artUrl(r.art, 40); return el('div', { class: 'sth' }, src ? img(src, 'ok') : placeholder('song')); };
        const playRec = (r) => { const id = r.id || r.cid; if (id) playItem({ kind: 'song', id, catalogId: r.cid || null, type: String(id).startsWith('i.') ? 'library-songs' : 'songs', name: r.title, artist: r.artist }); };
        const topSongs = [...songs.values()].sort((a, b) => b.n - a.n).slice(0, 10);
        const colA = el('div', null, el('h2', { text: S.stTopSongs }),
          ...topSongs.map((s, i) => el('div', { class: 'strow link', title: S.play, onclick: () => playRec(s.r) },
            el('span', { class: 'stn', text: String(i + 1) }), thumb(s.r), el('span', { class: 'stt', text: `${s.r.title} · ${s.r.artist}` }), el('span', { class: 'stc', text: `${s.n}×` }))));
        // by day (7 / 30 days) or by month (year / all, the last 24 months at most)
        const byDay = statsP === '7' || statsP === '30';
        const buckets = [];
        if (byDay) { for (let d = +statsP - 1; d >= 0; d--) { const t = new Date(now - d * 86400000); buckets.push({ k: t.toDateString(), label: t.toLocaleDateString(PL ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'short' }), ms: 0 }); } }
        else {
          const first = statsP === 'all' ? Math.min(...rows.map((r) => r.at)) : from;
          const d0 = new Date(first), d1 = new Date(now);
          let n = (d1.getFullYear() - d0.getFullYear()) * 12 + d1.getMonth() - d0.getMonth(); n = Math.min(23, Math.max(0, n));
          for (let m = n; m >= 0; m--) { const t = new Date(d1.getFullYear(), d1.getMonth() - m, 1); buckets.push({ k: t.getFullYear() + '-' + t.getMonth(), label: t.toLocaleDateString(PL ? 'pl-PL' : 'en-GB', { month: 'short', year: 'numeric' }), ms: 0 }); }
        }
        const bk = (at) => { const t = new Date(at); return byDay ? t.toDateString() : t.getFullYear() + '-' + t.getMonth(); };
        const bm = new Map(buckets.map((b) => [b.k, b]));
        for (const r of rows) { const b = bm.get(bk(r.at)); if (b) b.ms += r.ms || 0; }
        const mx = Math.max(1, ...buckets.map((b) => b.ms));
        colA.append(el('h2', { text: byDay ? S.stDays : S.stMonths }),
          el('div', { class: 'stdays' }, ...buckets.map((b) => el('i', { title: `${b.label}: ${hm(b.ms)}`, style: `height:${Math.max(2, Math.round(b.ms / mx * 100))}%` }))));
        const topAr = [...artists.values()].sort((a, b) => b.ms - a.ms).slice(0, 8), mxA = Math.max(1, ...topAr.map((a) => a.ms));
        const topAl = [...albums.values()].sort((a, b) => b.n - a.n).slice(0, 6);
        const colB = el('div', null, el('h2', { text: S.stTopArtists }),
          ...topAr.map((a, i) => el('div', { class: 'star link', onclick: () => go('search', { q: a.name }) },
            el('div', { class: 'strow' }, el('span', { class: 'stn', text: String(i + 1) }), el('span', { class: 'stt', text: a.name }), el('span', { class: 'stc', text: hm(a.ms) })),
            el('div', { class: 'sthb', style: `width:${Math.round(a.ms / mxA * 100)}%` }))),
          el('h2', { text: S.stTopAlbums }),
          ...topAl.map((a, i) => el('div', { class: 'strow link', onclick: () => go('search', { q: `${a.r.album} ${a.r.artist}` }) },
            el('span', { class: 'stn', text: String(i + 1) }), thumb(a.r), el('span', { class: 'stt', text: `${a.r.album} · ${a.r.artist}` }), el('span', { class: 'stc', text: `${a.n}×` }))));
        pad.appendChild(el('div', { class: 'stcols' }, colA, colB));
      }
      pad.appendChild(el('div', { class: 'stfoot' }, el('span', { class: 'pnote', text: S.stNote }),
        (all || []).length ? el('button', { class: 'btn sec', text: S.stClear, onclick: async () => { if (!confirm(S.stClearQ)) return; await window.lamp.histClear(); toast(S.stCleared); redo(); } }) : null));
    }).catch((e) => { sp.remove(); pad.appendChild(el('div', { class: 'empty', text: S.error + e.message })); });
  };

  const qInput = $('#q');
  qInput.parentNode.appendChild(el('button', { class: 'advbtn', title: S.advTitle + ' (Ctrl+Shift+F)', onclick: (e) => { e.preventDefault(); openAdv(true); } }, icon('tune')));
  qInput.placeholder = S.search;
  const doSearch = debounce(() => {
    const q = qInput.value.trim();
    const top = stack[stack.length - 1];
    if (q.length < 2 && !(top && top.route === 'search' && top.args.adv)) return;
    if (top && top.route === 'search') { top.args.q = q; top.node = null; show(top, true); }
    else go('search', { q });
  }, 350);
  qInput.addEventListener('input', doSearch);
  qInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); if (e.key === 'Escape') qInput.blur(); });

  // ======================= playback =======================
  function queueKey(it) { return it.kind === 'album' ? 'album' : it.kind === 'playlist' ? 'playlist' : it.kind === 'station' ? 'station' : 'song'; }
  async function startQueue(opts, shuffle) {
    try {
      mk.shuffleMode = shuffle ? 1 : 0;
      await mk.setQueue(Object.assign({ startPlaying: true }, opts));
      if (!mk.isPlaying) await mk.play();
    } catch (e) { console.warn('setQueue', e); toast(S.playErr); throw e; }
  }
  async function playItem(it, shuffle) {
    if (it && it.type === 'lamp-song-album') { const sa = songAlbums.get(it.id); if (sa) playList(sa.songs.map(norm), 0, null, !!shuffle); return; }
    nowPl = it.kind === 'playlist' ? it.id : null; markNav();
    if (!mk) return;
    try { await startQueue({ [queueKey(it)]: it.id }, !!shuffle); }
    catch (_) { if (it.catalogId && it.catalogId !== it.id) startQueue({ [queueKey(it)]: it.catalogId }, !!shuffle).catch(() => {}); }
  }
  async function playList(tracks, idx, ctx, shuffle) {
    if (!mk || !tracks.length) return;
    nowPl = ctx && typeof ctx === 'object' && ctx.kind === 'playlist' ? ctx.id : null; markNav();
    if (ctx && typeof ctx === 'object' && (ctx.kind === 'album' || ctx.kind === 'playlist')) {
      try { await startQueue({ [ctx.kind]: ctx.id, startWith: shuffle ? undefined : idx }, !!shuffle); return; } catch (_) { /* fall back to song list */ }
    }
    const from = Math.max(0, idx - 0);
    const ids = tracks.slice(from, from + 300).map((t) => t.id);
    try { await startQueue({ songs: ids }, !!shuffle); } catch (_) {}
  }
  function goAlbumOf(t) {
    const a = t.raw && rel(t.raw, 'albums');
    if (a && a.data && a.data[0]) go('detail', { id: a.data[0].id, type: a.data[0].type });
    else if (t.catalogId) api(cat(`/songs/${t.catalogId}`), { params: { include: 'albums' } }).then((r) => { const al = rel(r.data[0], 'albums'); if (al) go('detail', { id: al.data[0].id, type: 'albums' }); }).catch(() => {});
  }
  // The artist column of a song row opens the artist page. The song's artists come from its relationship when
  // the list already has it, else from the catalog song (or the library song) with include=artists; as a last
  // resort a catalog search by name. A song by several artists ("2Pac & Outlawz") shows a small menu to pick one.
  async function songArtists(t) {
    const fromRel = (r) => { const a = rel(r, 'artists'); return ((a && a.data) || []).map((x) => ({ id: x.id, type: x.type, name: (x.attributes && x.attributes.name) || '' })); };
    let list = t.raw ? fromRel(t.raw) : [];
    if (!list.length && t.catalogId) { try { const r = await api(cat(`/songs/${t.catalogId}`), { params: { include: 'artists' } }); list = fromRel(r.data && r.data[0]); } catch (_) {} }
    if (!list.length && t.lib) { try { const r = await api(lib(`/songs/${t.id}/artists`)); list = (r.data || []).map((x) => ({ id: x.id, type: x.type, name: (x.attributes && x.attributes.name) || '' })); } catch (_) {} }
    if (!list.length) { try { const r = await api(cat('/search'), { params: { term: t.artist, types: 'artists', limit: 1 } }); const a = (((r.results || {}).artists || {}).data || [])[0]; if (a) list = [{ id: a.id, type: a.type, name: (a.attributes && a.attributes.name) || t.artist }]; } catch (_) {} }
    return list.map((a) => ({ ...a, name: a.name || t.artist }));
  }
  async function goArtistOf(t, e) {
    const list = await songArtists(t);
    if (!list.length) { toast(S.error + t.artist); return; }
    if (list.length === 1) { go('artist', { id: list[0].id, type: list[0].type, name: list[0].name }); return; }
    menu(e, list.map((a) => ({ label: a.name, onclick: () => go('artist', { id: a.id, type: a.type, name: a.name }) })));
  }
  async function addToLibrary(it) {
    const id = it.catalogId || it.id;
    try { await api('/v1/me/library', { method: 'POST', params: { [`ids[${it.kind}s]`]: id } }); toast(S.added); } catch (e) { toast(S.error + e.message); }
  }
  // Not in Apple's public API docs; music.apple.com uses the same call. mode=all removes every copy of the song.
  async function removeFromPlaylist(t, pl, done) {
    try {
      await api(lib(`/playlists/${pl.id}/tracks`), { method: 'DELETE', params: { 'ids[library-songs]': t.id, mode: 'all' } });
      memo.clear(); done(); toast(S.removedFrom + pl.name);
    } catch (e) { toast(S.error + e.message); }
  }
  async function addToPlaylist(t, pl) {
    const data = [{ id: t.lib ? t.id : (t.catalogId || t.id), type: t.lib ? 'library-songs' : 'songs' }];
    try { await api(lib(`/playlists/${pl.id}/tracks`), { method: 'POST', body: { data } }); toast(S.addedTo + pl.name); memo.clear(); } catch (e) { toast(S.error + e.message); }
  }

  // ---- Loved ("Lubię to!") ----
  // A loved song is an Apple Music rating of 1 (the heart), so it is the same on the iPhone and on
  // music.apple.com. Songs from the catalog are rated by their catalog id, songs that exist only in your
  // library (uploaded, not matched) by their library id. Loving a catalog song also adds it to your library,
  // because the Loved page is built from your library. Loves made here are also kept locally with the time,
  // so the newest ones are at the top and show at once, before Apple's library list catches up.
  const nowTrack = (i) => ({ id: i.id, catalogId: i.catalogId || (/^\d+$/.test(i.id) ? i.id : null), lib: /^i\./.test(i.id), kind: 'song',
    name: i.title, artist: i.artist, album: i.album, artwork: i.artwork, duration: i.durationMs, url: i.url, raw: null });
  const love = (() => {
    const state = new Map();                        // key → true / false (unknown keys are missing)
    const removedHere = new Set();
    const keyOf = (t) => (t.catalogId ? 's:' + t.catalogId : 'l:' + t.id);
    const LKEY = 'lamp.loved';
    let local = {};
    try { local = JSON.parse(localStorage.getItem(LKEY) || '{}') || {}; } catch (_) { local = {}; }
    const saveLocal = () => { try { localStorage.setItem(LKEY, JSON.stringify(local)); } catch (_) {} };
    for (const k in local) state.set(k, true);
    const path = (k) => (k[0] === 's' ? '/v1/me/ratings/songs/' : '/v1/me/ratings/library-songs/') + encodeURIComponent(k.slice(2));
    function paint(k) {
      const on = state.get(k) === true;
      document.querySelectorAll(`.heart[data-k="${CSS.escape(k)}"]`).forEach((b) => { b.classList.toggle('on', on); b.title = on ? S.unlove : S.love; });
      const i = nowInfo(); if (i && keyOf(nowTrack(i)) === k) setTimeout(() => publish(true), 0);   // tray heart
    }
    function button(t, onUnlove) {
      const k = keyOf(t);
      const b = el('button', { class: 'heart', 'data-k': k, onclick: (e) => {
        e.stopPropagation();
        if (state.get(k) === true && onUnlove) onUnlove(); else set(t, state.get(k) !== true);
      } }, icon('heart'));
      b.classList.toggle('on', state.get(k) === true); b.title = state.get(k) === true ? S.unlove : S.love;
      return b;
    }
    // ask Apple for the ratings of songs we do not know yet: 50 ids per request, 4 requests at a time
    let queued = new Map(), timer = 0, waiters = [];
    async function fetchRatings(kind, ids) {
      try {
        const r = await api(`/v1/me/ratings/${kind}`, { params: { ids: ids.join(',') }, fresh: true });
        const got = new Set();
        for (const x of r.data || []) { const k = (kind === 'songs' ? 's:' : 'l:') + x.id; got.add(k); state.set(k, ((x.attributes || {}).value | 0) === 1); }
        for (const id of ids) { const k = (kind === 'songs' ? 's:' : 'l:') + id; if (!got.has(k) && !local[k]) state.set(k, false); }
      } catch (e) {
        if (!/HTTP 404/.test(e.message)) return;    // network error: stay unknown, asked again next time
        for (const id of ids) { const k = (kind === 'songs' ? 's:' : 'l:') + id; if (!local[k]) state.set(k, false); }
      }
      for (const id of ids) paint((kind === 'songs' ? 's:' : 'l:') + id);
    }
    async function flush() {
      timer = 0;
      const q = queued, ws = waiters; queued = new Map(); waiters = [];
      const by = { songs: [], 'library-songs': [] };
      for (const k of q.keys()) by[k[0] === 's' ? 'songs' : 'library-songs'].push(k.slice(2));
      const jobs = [];
      for (const kind in by) for (let i = 0; i < by[kind].length; i += 50) jobs.push([kind, by[kind].slice(i, i + 50)]);
      const run = async () => { while (jobs.length) { const [kind, ids] = jobs.shift(); await fetchRatings(kind, ids); } };
      await Promise.all([run(), run(), run(), run()]);
      ws.forEach((w) => w());
    }
    function check(items) {
      for (const t of items || []) { if (!t || t.kind !== 'song') continue; const k = keyOf(t); if (!state.has(k)) queued.set(k, true); }
      return new Promise((res) => { waiters.push(res); if (!timer) timer = setTimeout(flush, 60); });
    }
    const is = (t) => state.get(keyOf(t)) === true;
    const slim = (t) => ({ id: t.id, catalogId: t.catalogId || null, lib: !!t.lib, kind: 'song', name: t.name, artist: t.artist, album: t.album, artwork: t.artwork ? { url: t.artwork.url || t.artwork } : null, duration: t.duration || 0, url: t.url || '' });
    async function set(t, v, undo) {
      const k = keyOf(t), before = state.get(k);
      state.set(k, v);
      if (v) { local[k] = { ts: Date.now(), t: slim(t) }; removedHere.delete(k); } else { delete local[k]; removedHere.add(k); }
      saveLocal(); paint(k);
      try {
        if (v) await api(path(k), { method: 'PUT', body: { type: 'rating', attributes: { value: 1 } } });
        else await api(path(k), { method: 'DELETE' }).catch((e) => { if (!/HTTP 404/.test(e.message)) throw e; });
        if (v && !t.lib && t.catalogId) await api('/v1/me/library', { method: 'POST', params: { 'ids[songs]': t.catalogId } }).catch(() => {});
        libIdx = null;                                // the Loved page and Albums read the library again
        toast(v ? S.lovedAdd : S.lovedDel, { label: S.undo, onclick: undo || (() => set(t, !v)) });
      } catch (e) {
        if (before === undefined) state.delete(k); else state.set(k, before);
        if (before === true) local[k] = local[k] || { ts: Date.now(), t: slim(t) }; else delete local[k];
        saveLocal(); paint(k); toast(S.error + e.message);
      }
    }
    // Since iOS 17.1 a heart is a "favorite" and Apple keeps every favorite song in the library playlist
    // "Favourite Songs" (the same list as on the iPhone). The Loved page reads that playlist page by page,
    // which is fast; loves made here in the last minutes are added on top until Apple's list has them.
    // Without that playlist (older accounts) it falls back to checking every library song.
    async function favPlaylist() {
      let pls = myPlaylists;
      if (!pls.length) pls = (await allPages(lib('/playlists?limit=100'), 2000)).map(norm);
      return pls.find((p) => isFavPl(p.name)) || null;
    }
    const ts = (t) => (local[keyOf(t)] && local[keyOf(t)].ts) || 0;
    function localExtra(seen) {
      const out = [];
      for (const k in local) if (!seen.has(k) && state.get(k) === true && local[k].t) { seen.add(k); out.push(Object.assign({}, local[k].t)); }
      return out.sort((a, b) => ts(b) - ts(a));
    }
    // onBatch(items, done) is called with each page as it arrives
    async function all(onBatch) {
      const fav = await favPlaylist().catch(() => null);
      const seen = new Set();
      if (fav) {
        let next = lib(`/playlists/${fav.id}/tracks?limit=100`), first = true, n = 0;
        while (next && n < 20000) {
          const r = await api(next, { fresh: true });
          const items = (r.data || []).map(norm).filter((t) => t && t.kind === 'song');
          n += items.length;
          const page = [];
          for (const t of items) { const k = keyOf(t); if (seen.has(k) || removedHere.has(k)) continue; seen.add(k); state.set(k, true); page.push(t); }
          if (first) { first = false; page.unshift(...localExtra(new Set(seen)).filter((t) => { const k = keyOf(t); if (seen.has(k)) return false; seen.add(k); return true; })); }
          next = r.next || null;
          onBatch(page, !next);
        }
        if (first) onBatch(localExtra(seen), true);
        return;
      }
      const idx = await libraryIndex();
      const songs = (idx.songs || []).map(norm).filter((t) => t && t.kind === 'song');
      await check(songs);
      const out = [];
      for (const t of songs) { const k = keyOf(t); if (state.get(k) === true && !seen.has(k)) { seen.add(k); out.push(t); } }
      const added = (t) => (t.raw && t.raw.attributes && t.raw.attributes.dateAdded) || '';
      out.sort((a, b) => (added(b) > added(a) ? 1 : added(b) < added(a) ? -1 : 0));
      onBatch(localExtra(seen).concat(out), true);
    }
    return { button, check, is, set, all, keyOf };
  })();

  ROUTES.loved = (node) => {
    const h = head('', node);
    const kick = el('div', { class: 'kick', text: S.playlistK });
    let tl;
    const upd = () => { kick.textContent = `${S.playlistK} · ${S.songsN(tl.all.length)}`; const ms = tl.all.reduce((x, t) => x + (t.duration || 0), 0); foot.textContent = `${S.songsN(tl.all.length)}, ${Math.round(ms / 60000)}${S.min}`; };
    tl = trackList([], { loved: true, ctx: 'library-songs', onChange: () => { upd(); if (!tl.all.length) emptyBox.hidden = false; } });
    const shuffled = () => { const a = tl.all.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    node.appendChild(el('div', { class: 'hero loved' },
      el('div', { class: 'art lovedart' }, icon('heart')),
      el('div', { class: 'info' },
        kick,
        el('h1', { text: S.loved }),
        el('div', { class: 'meta' }),
        el('div', { class: 'btns' },
          el('button', { class: 'btn', onclick: () => playList(tl.all, 0, null, false) }, icon('play'), S.play),
          el('button', { class: 'btn sec', onclick: () => playList(shuffled(), 0, null, true) }, icon('shuffle'), S.shuffle)))));
    node.appendChild(tl.node);
    headFilter(h, tl.list);
    const foot = el('div', { class: 'foot' });
    const emptyBox = el('div', { class: 'empty', text: S.lovedEmpty, hidden: true });
    const sp = el('div', { class: 'empty', text: S.lovedLoading });
    node.append(sp, emptyBox, foot);
    love.all((songs, done) => {
      tl.add(songs); upd();
      if (done) { sp.remove(); if (!tl.all.length) emptyBox.hidden = false; }
    }).catch((e) => { sp.textContent = S.error + e.message; });
  };

  // ---- context menus ----
  const ctx = $('#ctx');
  function menu(e, items) {
    e.preventDefault();
    ctx.textContent = '';
    for (const it of items) {
      if (!it) continue;
      if (it === '-') { ctx.appendChild(el('hr')); continue; }
      if (it.sub) {
        ctx.appendChild(el('button', { text: it.label + ' ▸', onclick: (ev) => { ev.stopPropagation(); menu(e, [{ label: '← ' + it.label, back: true, onclick: () => menu(e, items) }, '-', ...it.sub]); } }));
        continue;
      }
      ctx.appendChild(el('button', { text: it.label, onclick: (ev) => { if (it.back) { ev.stopPropagation(); it.onclick(); return; } closeMenu(); it.onclick(); } }));
    }
    ctx.classList.add('open');
    const w = ctx.offsetWidth, h = ctx.offsetHeight;
    ctx.style.left = Math.min(e.clientX, innerWidth - w - 8) + 'px';
    ctx.style.top = Math.min(e.clientY, innerHeight - h - 8) + 'px';
  }
  function closeMenu() { ctx.classList.remove('open'); }
  document.addEventListener('click', (e) => { if (!ctx.contains(e.target)) closeMenu(); });
  window.addEventListener('blur', closeMenu);
  const copy = (u) => { navigator.clipboard.writeText(u).then(() => toast(S.copied)).catch(() => {}); };
  function trackMenu(e, t, remove, unlove) {
    const editable = myPlaylists.filter((p) => p.canEdit);
    menu(e, [
      { label: S.play, onclick: () => playItem(t) },
      { label: S.playNext, onclick: () => mk.playNext({ song: t.id }).then(() => toast(S.queued)).catch(() => toast(S.playErr)) },
      { label: S.playLater, onclick: () => mk.playLater({ song: t.id }).then(() => toast(S.queued)).catch(() => toast(S.playErr)) },
      '-',
      !t.lib && t.catalogId ? { label: S.addLib, onclick: () => addToLibrary(t) } : null,
      editable.length ? { label: S.addPl, sub: editable.map((p) => ({ label: p.name, onclick: () => addToPlaylist(t, p) })) } : null,
      remove ? { label: S.removePl, onclick: remove } : null,
      love.is(t) ? { label: S.unlove, onclick: unlove || (() => love.set(t, false)) } : { label: S.love, onclick: () => love.set(t, true) },
      { label: S.goAlbum, onclick: () => goAlbumOf(t) },
      t.artist ? { label: S.goArtist, onclick: () => goArtistOf(t, e) } : null,
      t.url ? { label: S.copyLink, onclick: () => copy(t.url) } : null
    ]);
  }
  function cardMenu(e, it) {
    const k = queueKey(it);
    menu(e, [
      { label: S.play, onclick: () => playItem(it) },
      it.kind !== 'station' ? { label: S.shuffle, onclick: () => playItem(it, true) } : null,
      it.kind !== 'station' ? { label: S.playNext, onclick: () => mk.playNext({ [k]: it.id }).then(() => toast(S.queued)).catch(() => toast(S.playErr)) } : null,
      it.kind !== 'station' ? { label: S.playLater, onclick: () => mk.playLater({ [k]: it.id }).then(() => toast(S.queued)).catch(() => toast(S.playErr)) } : null,
      !it.lib && it.kind !== 'station' && it.kind !== 'artist' ? '-' : null,
      !it.lib && it.kind !== 'station' && it.kind !== 'artist' ? { label: S.addLib, onclick: () => addToLibrary(it) } : null,
      it.kind === 'song' ? (love.is(it) ? { label: S.unlove, onclick: () => love.set(it, false) } : { label: S.love, onclick: () => love.set(it, true) }) : null,
      it.url ? { label: S.copyLink, onclick: () => copy(it.url) } : null
    ].filter((x, i, arr) => x || false));
  }

  // ======================= player bar =======================
  const bar = $('#bar');
  const npArt = el('div', { class: 'art' });
  const npT1 = el('div', { class: 't1', text: S.nothing }), npT2 = el('div', { class: 't2' });
  const npLove = el('span', { class: 'nplove' });
  const np = el('div', { class: 'np', title: S.cover, onclick: () => cover.open(true) }, npArt, el('div', { class: 'tt' }, npT1, npT2), npLove);
  const bShuf = el('button', { class: 'ib sm', title: S.shuffle, onclick: () => cmd('shuffle', !mk.shuffleMode) }, icon('shuffle'));
  const bPrev = el('button', { class: 'ib', title: S.prev, onclick: () => cmd('previous') }, icon('prev'));
  const bPlay = el('button', { class: 'ib big', title: S.play, onclick: () => cmd('toggle') }, icon('play'));
  const bNext = el('button', { class: 'ib', title: S.next, onclick: () => cmd('next') }, icon('next'));
  const repBadge = el('span', { class: 'badge', text: '1', style: 'display:none' });
  const bRep = el('button', { class: 'ib sm', title: S.repeat, onclick: () => cmd('repeat', ((mk.repeatMode | 0) + 1) % 3) }, icon('repeat'), repBadge);
  const seek = el('input', { type: 'range', min: 0, max: 1000, value: 0 });
  const tCur = el('span', { class: 'tm', text: '0:00' }), tDur = el('span', { class: 'tm', text: '0:00' });
  const vol = el('input', { type: 'range', min: 0, max: 100, value: Math.round((cfg.volume ?? 0.8) * 100), title: S.volume });
  const bMute = el('button', { class: 'ib', title: S.volume, onclick: () => { if (mk.volume > 0) { lastVol = mk.volume; cmd('volume', 0); } else cmd('volume', lastVol || 0.8); } }, icon('vol'));
  let lastVol = 0.8;
  const bLyr = el('button', { class: 'ib', title: S.lyrics, onclick: () => cover.open(true, true) }, icon('lyrics'));
  const bQueue = el('button', { class: 'ib', title: S.queue, onclick: () => queue.toggle() }, icon('queue'));
  const bCover = el('button', { class: 'ib', title: S.cover + ' (Ctrl+Shift+L)', onclick: () => cover.open(true) }, icon('expand'));
  bar.append(np,
    el('div', { class: 'mid' }, el('div', { class: 'ctrls' }, bShuf, bPrev, bPlay, bNext, bRep), el('div', { class: 'seek' }, tCur, seek, tDur)),
    el('div', { class: 'right' }, bLyr, bQueue, bCover, el('div', { class: 'vol' }, bMute, vol)));
  const setFill = (r) => r.style.setProperty('--p', (r.value / r.max * 100) + '%');
  let seeking = false;
  seek.addEventListener('input', () => { seeking = true; setFill(seek); tCur.textContent = fmt(seek.value / 1000 * (mk.currentPlaybackDuration || 0)); });
  seek.addEventListener('change', () => { cmd('seekTo', seek.value / 1000 * (mk.currentPlaybackDuration || 0)); seeking = false; });
  vol.addEventListener('input', () => { setFill(vol); cmd('volume', vol.value / 100); });
  setFill(vol);
  const setIcon = (b, n) => { const s = b.querySelector('svg'); s.replaceWith(icon(n)); };

  function cmd(name, arg) {
    if (name === 'cover') { cover.open(true); return; }
    if (name === 'theme') { document.body.classList.toggle('aurora', arg === 'aurora'); return; }
    if (name === 'layout') { document.body.classList.toggle('dock', arg === 'dock'); return; }
    if (name === 'accent') { setAccent(arg); return; }
    if (name === 'settings') { prefs.sync(arg); return; }
    if (name === 'openSettings') { prefs.open(); return; }
    if (name === 'winboat') { wbSheet.update(arg); return; }
    if (name === 'love') { const i = nowInfo(); if (i) { const t = nowTrack(i); love.set(t, !love.is(t)); } return; }
    if (!mk) return;
    try {
      switch (name) {
        case 'play': mk.play(); break;
        case 'pause': mk.pause(); break;
        case 'toggle': if (mk.isPlaying) mk.pause(); else if (mk.nowPlayingItem) mk.play(); break;
        case 'next': mk.skipToNextItem(); break;
        case 'previous': if (mk.currentPlaybackTime > 3) mk.seekToTime(0); else mk.skipToPreviousItem(); break;
        case 'seekTo': mk.seekToTime(Math.max(0, +arg || 0)); break;
        case 'volume': mk.volume = Math.max(0, Math.min(1, +arg)); window.lamp.setting('volume', mk.volume); break;
        case 'shuffle': mk.shuffleMode = arg ? 1 : 0; break;
        case 'repeat': mk.repeatMode = arg | 0; break;
        case 'signOut': mk.unauthorize && mk.unauthorize(); break;
      }
    } catch (e) { console.warn('cmd', name, e); }
    setTimeout(() => publish(true), 120);
  }
  window.lamp.onCommand(cmd);

  function nowInfo() {
    const it = mk && mk.nowPlayingItem;
    if (!it) return null;
    const a = it.attributes || {};
    const pp = a.playParams || {};
    return {
      id: String(it.id || pp.id || ''), catalogId: String(pp.catalogId || it.songId || ''), title: a.name || it.title || '', artist: a.artistName || it.artistName || '',
      album: a.albumName || it.albumName || '', artwork: a.artwork || it.artwork, durationMs: a.durationInMillis || (it.playbackDuration || 0),
      url: a.url || ''
    };
  }
  let lastPub = 0, curId = null;
  function publish(force) {
    try { hist.tick(nowInfo(), !!(mk && mk.isPlaying), mk ? mk.currentPlaybackTime || 0 : 0); } catch (_) {}
    const now = Date.now();
    if (!force && now - lastPub < 900) { updateTime(); return; }
    lastPub = now;
    const i = nowInfo();
    const status = mk && mk.isPlaying ? 'playing' : i ? 'paused' : 'stopped';
    const st = {
      status,
      meta: i ? { id: i.id, title: i.title, artist: i.artist, album: i.album, artUrl: artUrl(i.artwork, 300).replace('webp', 'jpg'), durationMs: i.durationMs, url: i.url } : null,
      position: mk ? mk.currentPlaybackTime || 0 : 0, duration: mk ? mk.currentPlaybackDuration || 0 : 0,
      volume: mk ? mk.volume : 1, shuffle: !!(mk && mk.shuffleMode), repeat: mk ? mk.repeatMode | 0 : 0,
      loved: i ? love.is(nowTrack(i)) : false
    };
    window.lamp.state(st);
    // bar
    if ((i && i.id) !== curId) {
      curId = i && i.id;
      npArt.textContent = '';
      if (i) { const src = artUrl(i.artwork, 60); npArt.appendChild(src ? img(src, 'ok') : placeholder('song')); }
      npT1.textContent = i ? i.title : S.nothing;
      npT2.textContent = '';
      if (i) npT2.append(el('span', { class: 'ar', text: i.artist }), i.album ? el('span', { class: 'al' }, el('span', { class: 'sep', text: i.artist ? ' — ' : '' }), i.album) : null);
      npLove.textContent = ''; if (i) npLove.appendChild(love.button(nowTrack(i)));
      cover.setLove(i ? nowTrack(i) : null);
      refreshNowMarks();
      if (queue.isOpen()) queue.render();
    }
    setIcon(bPlay, status === 'playing' ? 'pause' : 'play');
    document.body.classList.toggle('paused', status !== 'playing');
    bShuf.classList.toggle('on', st.shuffle);
    bRep.classList.toggle('on', st.repeat > 0); repBadge.style.display = st.repeat === 1 ? 'block' : 'none';
    if (document.activeElement !== vol) { vol.value = Math.round(st.volume * 100); setFill(vol); }
    setIcon(bMute, st.volume > 0 ? 'vol' : 'mute');
    updateTime();
    cover.update(i, st);
  }
  function updateTime() {
    if (!mk || seeking) return;
    const d = mk.currentPlaybackDuration || 0, p = mk.currentPlaybackTime || 0;
    seek.value = d ? Math.round(p / d * 1000) : 0; setFill(seek);
    tCur.textContent = fmt(p); tDur.textContent = d ? '-' + fmt(d - p) : '0:00';
  }
  function refreshNowMarks() {
    const i = nowInfo();
    view.querySelectorAll('.tr.now').forEach((r) => {
      r.classList.remove('now');
      const n = r.querySelector('.n'); const eq = n.querySelector('.eq'); if (eq) { eq.remove(); n.firstChild.style.display = ''; }
    });
    if (!i) return;
    const hit = (r) => (r.dataset.id && (r.dataset.id === i.id || r.dataset.id === i.catalogId)) || (r.dataset.cid && (r.dataset.cid === i.id || r.dataset.cid === i.catalogId));
    view.querySelectorAll('.tr').forEach((r) => {
      if (!hit(r)) return;
      r.classList.add('now');
      const n = r.querySelector('.n');
      if (n.firstChild && n.firstChild.tagName === 'SPAN') { n.firstChild.style.display = 'none'; n.insertBefore(el('span', { class: 'eq' }, el('i'), el('i'), el('i')), n.firstChild); }
    });
  }

  // ======================= queue drawer =======================
  const queue = (function () {
    const d = $('#queue');
    const list = el('div', { class: 'list' });
    d.append(el('h3', {}, el('span', { text: S.queue }), el('button', { class: 'ib', onclick: () => toggle(false) }, icon('close'))), list);
    let open = false;
    function toggle(v) { open = v === undefined ? !open : v; d.classList.toggle('open', open); bQueue.classList.toggle('on', open); if (open) render(); }
    function render() {
      list.textContent = '';
      const q = mk && mk.queue; if (!q) return;
      const items = q.items || []; const pos = q.position | 0;
      const from = Math.max(0, pos - 5);
      if (from < pos) list.appendChild(el('div', { class: 'qlabel', text: S.history }));
      for (let i = from; i < Math.min(items.length, pos + 150); i++) {
        if (i === pos + 1) list.appendChild(el('div', { class: 'qlabel', text: S.queue }));
        const it = items[i]; const a = it.attributes || {};
        const src = artUrl(a.artwork || it.artwork, 44);
        list.appendChild(el('div', { class: 'qi' + (i === pos ? ' cur' : '') + (i < pos ? ' past' : ''), onclick: () => { mk.changeToMediaAtIndex(i); } },
          src ? img(src, 'ok') : el('div', { style: 'width:40px;height:40px;border-radius:4px;overflow:hidden;flex:none' }, placeholder('song')),
          el('div', { class: 'tt' }, el('div', { class: 't1', text: a.name || it.title || '' }), el('div', { class: 't2', text: a.artistName || '' }))));
      }
      const cur = list.querySelector('.cur'); if (cur) cur.scrollIntoView({ block: 'center' });
    }
    return { toggle, render, isOpen: () => open };
  })();

  // ======================= cover view + lyrics =======================
  function parseTime(t) {
    if (!t) return NaN; t = t.trim();
    if (/s$/.test(t)) return parseFloat(t);
    let v = 0; for (const p of t.split(':').map(parseFloat)) v = v * 60 + p; return v;
  }
  function decodeEnt(s) {
    return s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
      .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  }
  function parseTTML(ttml) {
    const synced = !/itunes:timing="None"/.test(ttml);
    const lines = []; const re = /<p\b([^>]*)>([\s\S]*?)<\/p>/g; let m;
    while ((m = re.exec(ttml))) {
      const b = /\bbegin="([^"]+)"/.exec(m[1]);
      let inner = m[2].replace(/<span[^>]*ttm:role="x-bg"[^>]*>[\s\S]*?<\/span>\s*<\/span>|<span[^>]*ttm:role="x-bg"[^>]*>[\s\S]*?<\/span>/g, '');
      inner = inner.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '');
      const text = decodeEnt(inner).replace(/\s+/g, ' ').trim();
      if (text) lines.push({ t: b ? parseTime(b[1]) : NaN, text });
    }
    return { synced: synced && lines.some((l) => !isNaN(l.t)), lines };
  }
  const lyricsCache = new Map();
  async function fetchLyrics(i) {
    const cid = i && i.catalogId && !/^[ilp]\./.test(i.catalogId) ? i.catalogId : (i && !/^[ilp]\./.test(i.id) ? i.id : null);
    if (!cid) return null;
    if (lyricsCache.has(cid)) return lyricsCache.get(cid);
    let res = null;
    for (const kind of ['lyrics', 'syllable-lyrics']) {
      try {
        const r = await api(cat(`/songs/${cid}/${kind}`));
        const ttml = r.data && r.data[0] && r.data[0].attributes && r.data[0].attributes.ttml;
        if (ttml) { res = parseTTML(ttml); if (res.lines.length) break; }
      } catch (_) {}
    }
    lyricsCache.set(cid, res); return res;
  }
  const cover = (function () {
    const root = $('#cover');
    const bg = el('div', { class: 'bg' }), tint = el('div', { class: 'tint' });
    const art = el('img', { class: 'cart', alt: '' });
    const title = el('div', { class: 'ctitle' }), sub = el('div', { class: 'csub' });
    const range = el('input', { type: 'range', min: 0, max: 1000, value: 0 });
    const cCur = el('span', { class: 'tm', text: '0:00' }), cDur = el('span', { class: 'tm', text: '0:00' });
    const cShuf = el('button', { class: 'ib sm', title: S.shuffle, onclick: () => cmd('shuffle', !mk.shuffleMode) }, icon('shuffle'));
    const cPlay = el('button', { class: 'ib big', onclick: () => cmd('toggle') }, icon('play'));
    const cRepB = el('span', { class: 'badge', text: '1', style: 'display:none' });
    const cRep = el('button', { class: 'ib sm', title: S.repeat, onclick: () => cmd('repeat', ((mk.repeatMode | 0) + 1) % 3) }, icon('repeat'), cRepB);
    const cVol = el('input', { type: 'range', min: 0, max: 100, value: 80 });
    const bL = el('button', { class: 'top', title: S.lyrics, onclick: () => toggleLyrics() }, icon('lyrics'));
    const bX = el('button', { class: 'top', title: S.close, onclick: () => open(false) }, icon('close'));
    const cLove = el('span', { class: 'clove' });
    const lyrBox = el('div', { class: 'lyrics' }), lyrInner = el('div', { class: 'lyrinner' }); lyrBox.appendChild(lyrInner);
    const stage = el('div', { class: 'stage' },
      el('div', { class: 'left' }, art, el('div', { class: 'ctt' }, el('div', { class: 'ctx2' }, title, sub), cLove), el('div', { class: 'seek' }, cCur, range, cDur),
        el('div', { class: 'ctrls' }, cShuf, el('button', { class: 'ib', onclick: () => cmd('previous') }, icon('prev')), cPlay, el('button', { class: 'ib', onclick: () => cmd('next') }, icon('next')), cRep),
        el('div', { class: 'vol' }, icon('vol'), cVol)),
      lyrBox);
    root.append(bg, tint, el('div', { class: 'topbar' }, bL, bX), stage);
    let isOpen = false, showLyr = localStorage.getItem('lamp.lyrics') !== '0', seekingC = false, lyrId = null, lyr = null, active = -1, raf = 0, info = null;
    range.addEventListener('input', () => { seekingC = true; setFill(range); });
    range.addEventListener('change', () => { cmd('seekTo', range.value / 1000 * (mk.currentPlaybackDuration || 0)); seekingC = false; });
    cVol.addEventListener('input', () => { setFill(cVol); cmd('volume', cVol.value / 100); });
    function open(v, lyricsOn) {
      isOpen = v; root.classList.toggle('open', v);
      if (lyricsOn && !showLyr) toggleLyrics();
      if (v) { lyrId = null; publish(true); tick(); } else cancelAnimationFrame(raf);
    }
    function toggleLyrics() {
      showLyr = !showLyr; localStorage.setItem('lamp.lyrics', showLyr ? '1' : '0');
      stage.classList.toggle('withlyr', showLyr); bL.classList.toggle('on', showLyr);
      if (showLyr) { lyrId = null; loadLyrics(); }
    }
    stage.classList.toggle('withlyr', showLyr); bL.classList.toggle('on', showLyr);
    function renderLyrics(state) {
      lyrInner.textContent = ''; active = -1;
      if (state === 'loading') { lyrInner.appendChild(el('div', { class: 'msg', text: S.loadingLyrics })); return; }
      if (!lyr || !lyr.lines.length) { lyrInner.appendChild(el('div', { class: 'msg', text: S.noLyrics })); return; }
      lyrBox.classList.toggle('unsynced', !lyr.synced);
      for (const ln of lyr.lines) {
        const d = el('div', { class: 'line', text: ln.text });
        if (lyr.synced && !isNaN(ln.t)) d.addEventListener('click', () => cmd('seekTo', ln.t + 0.01));
        ln.node = d; lyrInner.appendChild(d);
      }
      lyrBox.scrollTop = 0;
    }
    async function loadLyrics() {
      if (!isOpen || !showLyr) return;
      const id = info && info.id;
      if (id === lyrId) return;
      lyrId = id;
      if (!info) { lyr = null; renderLyrics(); return; }
      renderLyrics('loading');
      const r = await fetchLyrics(info);
      if (lyrId !== id) return;
      lyr = r; renderLyrics();
    }
    function tick() {
      cancelAnimationFrame(raf);
      const f = () => {
        if (!isOpen) return;
        if (mk && !seekingC) {
          const d = mk.currentPlaybackDuration || 0, p = mk.currentPlaybackTime || 0;
          range.value = d ? Math.round(p / d * 1000) : 0; setFill(range);
          cCur.textContent = fmt(p); cDur.textContent = '-' + fmt(Math.max(0, d - p));
        }
        if (lyr && lyr.synced && showLyr && mk) {
          const t = (mk.currentPlaybackTime || 0) + 0.25; let idx = -1;
          for (let i = 0; i < lyr.lines.length; i++) { if (lyr.lines[i].t <= t) idx = i; else if (lyr.lines[i].t > t) break; }
          if (idx !== active) {
            if (active >= 0 && lyr.lines[active]) lyr.lines[active].node.classList.remove('active');
            active = idx;
            const n = idx >= 0 && lyr.lines[idx].node;
            if (n) { n.classList.add('active'); lyrBox.scrollTo({ top: n.offsetTop - lyrBox.clientHeight * 0.38, behavior: 'smooth' }); }
          }
        }
        raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    }
    function update(i, st) {
      info = i;
      if (!isOpen) return;
      const big = i ? artUrl(i.artwork, 900) : '';
      if (art.dataset.src !== big) { art.dataset.src = big; if (big) art.src = big; else art.removeAttribute('src'); bg.style.backgroundImage = i ? `url("${artUrl(i.artwork, 300)}")` : 'none'; }
      title.textContent = i ? i.title : S.nothing; sub.textContent = i ? [i.artist, i.album].filter(Boolean).join(' — ') : '';
      setIcon(cPlay, st.status === 'playing' ? 'pause' : 'play');
      cShuf.classList.toggle('on', st.shuffle); cRep.classList.toggle('on', st.repeat > 0); cRepB.style.display = st.repeat === 1 ? 'block' : 'none';
      if (document.activeElement !== cVol) { cVol.value = Math.round(st.volume * 100); setFill(cVol); }
      loadLyrics();
    }
    function setLove(t) { cLove.textContent = ''; if (t) cLove.appendChild(love.button(t)); }
    return { open, update, setLove, isOpen: () => isOpen };
  })();

  // ======================= keyboard =======================
  document.addEventListener('keydown', (e) => {
    const typing = e.target && /INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range';
    if (e.ctrlKey && e.shiftKey && (e.key === 'L' || e.key === 'l')) { e.preventDefault(); cover.open(!cover.isOpen()); }
    else if (e.ctrlKey && !e.shiftKey && !e.altKey && (e.key === 'l' || e.key === 'L')) { e.preventDefault(); const i = nowInfo(); if (i) { const t = nowTrack(i); love.set(t, !love.is(t)); } }
    else if (e.key === 'Escape') { if (cover.isOpen()) cover.open(false); else if (queue.isOpen()) queue.toggle(false); closeMenu(); }
    else if (e.ctrlKey && e.shiftKey && (e.key === 'F' || e.key === 'f')) { e.preventDefault(); openAdv(true); }
    else if (e.ctrlKey && (e.key === 'f' || e.key === 'k')) { e.preventDefault(); qInput.focus(); qInput.select(); }
    else if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); back(); }
    else if (!typing && e.key === ' ') { e.preventDefault(); cmd('toggle'); }
    else if (!typing && e.ctrlKey && e.key === 'ArrowRight') { e.preventDefault(); cmd('next'); }
    else if (!typing && e.ctrlKey && e.key === 'ArrowLeft') { e.preventDefault(); cmd('previous'); }
    else if (e.ctrlKey && (e.key === 'r' || e.key === 'R')) { e.preventDefault(); memo.clear(); window.lamp.reload(); }
  });
  window.addEventListener('mouseup', (e) => { if (e.button === 3) back(); });

  // ======================= boot =======================
  const loginBox = $('#login');
  function showLogin(errText) {
    loginBox.textContent = '';
    const box = el('div', { class: 'lbox' },
      $('.brand .light-only').cloneNode(), $('.brand .dark-only').cloneNode(),
      el('h1', { text: S.signInTitle }), el('p', { text: S.signInText }));
    if (errText) {
      box.append(el('button', { class: 'btn', onclick: () => window.lamp.reload() }, S.retry), el('div', { class: 'err', text: errText }));
    } else {
      box.append(el('button', { class: 'btn', onclick: async () => {
        try { await mk.authorize(); } catch (e) { console.warn('authorize', e); }
        if (mk.isAuthorized) { loginBox.classList.remove('open'); afterLogin(); }
      } }, S.signIn));
    }
    loginBox.appendChild(box); loginBox.classList.add('open');
  }
  async function afterLogin() {
    sf = mk.storefrontId || mk.storefrontCountryCode || sf;
    try { if (!mk.storefrontId) { const r = await api('/v1/me/storefront'); sf = (r.data && r.data[0] && r.data[0].id) || sf; } } catch (_) {}
    mark('signed in');
    loadPlaylists();
    loadCounts();
    go(localStorage.getItem('lamp.start') || 'home', {}, { root: true });
  }

  const mark = (n) => { try { window.lamp.mark && window.lamp.mark(n); } catch (_) {} };
  mark('script start');
  const mkLoad = loadMusicKit(); mkLoad.catch(() => {});
  try {
    const tk = await window.lamp.token(false);
    mark('token');
    if (!tk.token) { showLogin(S.tokenErr + (tk.error ? '\n\n' + tk.error : '')); return; }
    devToken = tk.token;
    await mkLoad; mark('musickit loaded');
    if (window.lamp.drm) await window.lamp.drm();   // Widevine ready (the main process got it ready meanwhile)
    const MK = window.MusicKit;
    await MK.configure({ developerToken: devToken, app: { name: 'Apple Music', build: '2025.1.0' }, bitrate: (MK.PlaybackBitrate && MK.PlaybackBitrate.HIGH) || 256, suppressErrorDialog: true });
    mk = MK.getInstance(); mark('musickit configured');
    try { mk.volume = cfg.volume ?? 0.8; } catch (_) {}
    const E = MK.Events || {};
    for (const n of ['playbackStateDidChange', 'nowPlayingItemDidChange', 'playbackDurationDidChange', 'shuffleModeDidChange', 'repeatModeDidChange', 'playbackVolumeDidChange']) mk.addEventListener(E[n] || n, () => publish(true));
    mk.addEventListener(E.playbackTimeDidChange || 'playbackTimeDidChange', () => publish(false));
    for (const n of ['queueItemsDidChange', 'queuePositionDidChange']) mk.addEventListener(E[n] || n, () => { if (queue.isOpen()) queue.render(); });
    mk.addEventListener(E.mediaPlaybackError || 'mediaPlaybackError', (e) => { console.warn('playback error', e); toast(S.playErr); });
    mk.addEventListener(E.authorizationStatusDidChange || 'authorizationStatusDidChange', () => { if (!mk.isAuthorized) showLogin(); });
    if (!mk.isAuthorized) showLogin(); else afterLogin();
    publish(true);
  } catch (e) {
    console.error(e);
    showLogin(S.error + (e && e.message || e));
  }
})();
