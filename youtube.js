const ClientId = "PASTE_YOUR_CLIENT_ID.apps.googleusercontent.com";
const Scope = "https://www.googleapis.com/auth/youtube";

let token = null;

function loginWithYouTube() {
    return new Promise((resolve) => {
        const client = window.google.accounts.oauth2.initTokenClient({
            client_id: ClientId,
            scope: Scope,
            callback: (response) => {
                token = response.access_token || null;
                resolve(token);
            },
            error_callback: () => resolve(null),
        });
        client.requestAccessToken();
    });
}

export async function createYouTubePlaylist(title, description, songs) {
    if (!token) {
        token = await loginWithYouTube();
    }
    if (!token) return null;

    const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
    };

    // 1. Create the playlist
    const createRes = await fetch(
        "https://www.googleapis.com/youtube/v3/playlists?part=snippet,status",
        {
            method: "POST",
            headers,
            body: JSON.stringify({
                snippet: { title, description },
                status: { privacyStatus: "private" },
            }),
        }
    );
    if (!createRes.ok) return null;
    const playlist = await createRes.json();

    // 2. Add each song, one at a time (that's how YouTube works)
    for (const song of songs) {
        if (!song.youtubeId) continue; // skip songs without a video ID
        await fetch("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet", {
            method: "POST",
            headers,
            body: JSON.stringify({
                snippet: {
                    playlistId: playlist.id,
                    resourceId: { kind: "youtube#video", videoId: song.youtubeId },
                },
            }),
        });
    }

    return `https://www.youtube.com/playlist?list=${playlist.id}`;
}