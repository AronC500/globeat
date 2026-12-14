const ClientId = "114747862179-9f1g2hpjvc90lujbuknnknib71ut7f89.apps.googleusercontent.com";
const Scope = "https://www.googleapis.com/auth/youtube";

let token = null;

function loginWithYouTube() {
    return new Promise((resolve) => {
        const client = window.google.accounts.oauth2.initTokenClient({
            client_id: ClientId,
            scope: Scope,
            callback: (response) => resolve(response.access_token),
            error_callback: () => resolve(null),
        });
        client.requestAccessToken();
    });
}

export async function createYouTubePlaylist(title, description, songs) {
    if (!token) {
        token = await loginWithYouTube();
    }
    if (!token) {
        return null;
    }

    const youtubeReq = await fetch(
        "https://www.googleapis.com/youtube/v3/playlists?part=snippet,status",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                snippet: { title, description },
                status: { privacyStatus: "public" },
            }),
        }
    );
    if (!youtubeReq.ok) {
        console.log(await youtubeReq.text());
        return null;
    }
    const playlist = await youtubeReq.json();

    for (let i = 0; i < songs.length; i++) {
        const song = songs[i];
        await fetch("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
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