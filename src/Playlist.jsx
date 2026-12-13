import { useState } from "react";
import "./Playlist.css";

const Songs = [
    { title: "Choosin' Texas", artist: "Ella Langley", length: "3:52", image: "" },
    { title: "Man I Need", artist: "Olivia Dean", length: "3:04", image: "" },
    { title: "I Just Might", artist: "Bruno Mars", length: "3:33", image: "" },
    { title: "So Easy (To Fall In Love)", artist: "Olivia Dean", length: "2:49", image: "" },
    { title: "The Fate of Ophelia", artist: "Taylor Swift", length: "3:46", image: "" },
    { title: "End of Beginning", artist: "Djo", length: "2:39", image: "" },
    { title: "Aperture", artist: "Harry Styles", length: "5:11", image: "" },
    { title: "Stateside", artist: "PinkPantheress & Zara Larsson", length: "3:04", image: "" },
    { title: "The Great Divide", artist: "Noah Kahan", length: "5:17", image: "" },
    { title: "Swim", artist: "BTS", length: "2:39", image: "" },
    { title: "Drop Dead", artist: "Olivia Rodrigo", length: "3:44", image: "" },
    { title: "Risk It All", artist: "Bruno Mars", length: "3:24", image: "" },
    { title: "Golden", artist: "HUNTR/X", length: "3:14", image: "" },
    { title: "Ordinary", artist: "Alex Warren", length: "3:06", image: "" },
    { title: "Back to Friends", artist: "Sombr", length: "3:19", image: "" },
    { title: "Daisies", artist: "Justin Bieber", length: "2:56", image: "" },
];

const SpotifyLink = "https://open.spotify.com/playlist/YOUR_PLAYLIST_ID";

function formatMinutes(total) {
    const hours = Math.floor(total / 60);
    const mins = total % 60;

    if (hours === 0) {
        return `${mins} min`;
    }
    if (mins === 0) {
        return `${hours} hr`;
    }
    return `${hours} hr ${mins} min`;
}

function toSeconds(length) {
    const [min, sec] = length.split(":").map(Number);
    return min * 60 + sec;
}

export function rideMinutes(rideTime) {
    const hours = rideTime.match(/(\d+)\s*hr/);
    const mins = rideTime.match(/(\d+)\s*min/);
    return (hours ? Number(hours[1]) * 60 : 0) + (mins ? Number(mins[1]) : 0);
}

function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

export function pickSongs(minutes) {
    const target = minutes * 60;
    const order = shuffle(Songs);
    const picked = [];
    let total = 0;
    let i = 0;

    while (total < target) {
        const song = order[i % order.length];
        const length = toSeconds(song.length);

        picked.push(song);
        total += length;
        i++;

        if (total > target) {
            break;
        }
    }
    return picked;
}

function totalMinutes(songs) {
    let seconds = 0;
    songs.forEach((song) => {
        seconds += toSeconds(song.length);
    });
    return Math.round(seconds / 60);
}

function Playlist({ trip, onBack, onSave, onUnsave, onViewSaved, isSaved }) {
    const saved = isSaved;
    const [showPopup, setShowPopup] = useState(false);

    function handleSave() {
        if (saved) {
            onUnsave(trip);
            setShowPopup(false);
            return;
        }
        onSave(trip);
        setShowPopup(true);
        setTimeout(() => setShowPopup(false), 5000);
    }

    const from = trip?.from;
    const to = trip?.to;
    const songs = trip.songs;
    const minutes = totalMinutes(songs);

    return (
        <div className="Playlist">
            <button className="backButton" onClick={onBack}>
                <img className="backIcon" src="/WhiteBack.png" alt="" />
            </button>

            <div className="playlistHeader">
                <div className="cover">Pop</div>
                <div className="headerText">
                    <h1>Times Square</h1>
                    <p>Inspired by the energy of the city that never sleeps.</p>
                </div>
            </div>

            <div className="timeBox">
                <div className="timeRow">
                    <span className="totalSongs">{songs.length} songs</span>
                    <span className="minutes">{formatMinutes(minutes)}</span>
                </div>
                <div className="timeBar" />
                <div className="timeRow small">
                    <span>{from}</span>
                    <span>{to}</span>
                </div>
            </div>

            <div className="songListBox">
                <div className="songList">
                    {songs.map((song, index) => (
                        <div className="songRow" key={index}>
                            <span className="songNumber">{index + 1}</span>
                            {song.image ? <img className="albumArt" src={song.image} alt="" /> :
                                <div className="albumArt placeholder">
                                    <img className="noteIcon" src="/GrayNote.png" alt="" />
                                </div>
                            }
                            <div className="songText">
                                <span className="songTitle">{song.title}</span>
                                <span className="songArtist">{song.artist}</span>
                            </div>
                            <span className="songLength">{song.length}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="buttonsBox">
                {showPopup && (
                    <div className="savedPopup">
                        <span className="savedText">
                            <span className="savedCircle">
                                <img className="savedCheckIcon" src="/BlackCheck.png" alt="" />
                            </span>
                            Saved to your trips
                        </span>
                        <button type="button" className="savedView" onClick={onViewSaved}>
                            View
                        </button>
                    </div>
                )}

                <button className={saved ? "saveButton saved" : "saveButton"} onClick={handleSave} >
                    {saved ? "Saved" : "Save trip"}
                </button>
                <a className="spotifyButton" href={SpotifyLink} target="_blank" rel="noreferrer">
                    <img className="spotifyLogo" src="/spotifyLogo.png" alt="" />
                    Open in Spotify
                </a>
            </div>
        </div>
    );
}

export default Playlist;