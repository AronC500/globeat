import { useState } from "react";
import "./Playlist.css";
import { createYouTubePlaylist } from "./youtube.js";

const Songs = [
    { title: "Empire State Of Mind", artist: "JAY-Z & Alicia Keys", length: "4:36", image: "", youtubeId: "_ydMlTassYc", genres: ["Hip-hop", "Pop"] },
    { title: "Juicy", artist: "The Notorious B.I.G.", length: "5:02", image: "", youtubeId: "7Y8VPQcPHhY", genres: ["Hip-hop"] },
    { title: "Hypnotize", artist: "The Notorious B.I.G.", length: "3:50", image: "", youtubeId: "H9NuWEeODew", genres: ["Hip-hop"] },
    { title: "N.Y. State of Mind", artist: "Nas", length: "4:54", image: "", youtubeId: "izhKFB0_2w0", genres: ["Hip-hop"] },
    { title: "Shook Ones, Pt. II", artist: "Mobb Deep", length: "5:25", image: "", youtubeId: "SLjXz9ghUtk", genres: ["Hip-hop"] },
    { title: "C.R.E.A.M.", artist: "Wu-Tang Clan", length: "4:12", image: "", youtubeId: "or5C2jV1qRc", genres: ["Hip-hop"] },
    { title: "The Message", artist: "Grandmaster Flash & The Furious Five", length: "7:11", image: "", youtubeId: "JfnFkJDuDM0", genres: ["Hip-hop"] },
    { title: "Lean Back", artist: "Terror Squad", length: "4:07", image: "", youtubeId: "0HlYIx1LDmU", genres: ["Hip-hop"] },
    { title: "Bodak Yellow", artist: "Cardi B", length: "3:43", image: "", youtubeId: "vkGp69seHcc", genres: ["Hip-hop"] },
    { title: "No Sleep Till Brooklyn", artist: "Beastie Boys", length: "4:07", image: "", youtubeId: "9b9-S5EB0mw", genres: ["Hip-hop", "Rock"] },
    { title: "Munch (Feelin' U)", artist: "Ice Spice", length: "1:44", image: "", youtubeId: "pfN3bLbco04", genres: ["Hip-hop"] },
    { title: "Theme From New York, New York", artist: "Frank Sinatra", length: "3:26", image: "", youtubeId: "gFwuHsra6Oc", genres: ["Jazz"] },
    { title: "Take the \"A\" Train", artist: "Duke Ellington", length: "2:55", image: "", youtubeId: "-JhdxgV99Mc", genres: ["Jazz"] },
    { title: "Harlem Air-Shaft", artist: "Duke Ellington", length: "2:57", image: "", youtubeId: "aJYU_zNkbmQ", genres: ["Jazz"] },
    { title: "Drop Me Off In Harlem", artist: "Ella Fitzgerald & Duke Ellington", length: "3:40", image: "", youtubeId: "pkwnwYWui5c", genres: ["Jazz"] },
    { title: "Manhattan", artist: "Ella Fitzgerald", length: "2:52", image: "", youtubeId: "-OwenavG9MU", genres: ["Jazz"] },
    { title: "Autumn In New York", artist: "Billie Holiday", length: "3:44", image: "", youtubeId: "r9PYx9T80J4", genres: ["Jazz"] },
    { title: "Autumn In New York", artist: "Ella Fitzgerald & Louis Armstrong", length: "5:58", image: "", youtubeId: "fMZ7mF1bZQ0", genres: ["Jazz"] },
    { title: "Lullaby Of Birdland", artist: "Sarah Vaughan", length: "4:00", image: "", youtubeId: "YhEROBiJYYw", genres: ["Jazz"] },
    { title: "Central Park West", artist: "John Coltrane", length: "4:14", image: "", youtubeId: "euE0wyRmyZs", genres: ["Jazz"] },
    { title: "New York State of Mind", artist: "Billy Joel", length: "6:03", image: "", youtubeId: "LnGMcxWmtRA", genres: ["Jazz", "Rock", "Pop"] },
    { title: "Welcome To New York", artist: "Taylor Swift", length: "3:32", image: "", youtubeId: "RvYysauPsMc", genres: ["Pop"] },
    { title: "New York City", artist: "The Chainsmokers", length: "3:09", image: "", youtubeId: "wtvSOLKm8V4", genres: ["Electronic", "Pop"] },
    { title: "Empire State of Mind (Part II)", artist: "Alicia Keys", length: "3:36", image: "", youtubeId: "_W44NZvHc9I", genres: ["R&B", "Pop"] },
    { title: "Real Love", artist: "Mary J. Blige", length: "4:30", image: "", youtubeId: "nXiBUgOzgVQ", genres: ["R&B"] },
    { title: "On Broadway", artist: "The Drifters", length: "2:59", image: "", youtubeId: "5XtYvR8ryj8", genres: ["Soul / Funk", "R&B"] },
    { title: "Native New Yorker", artist: "Odyssey", length: "5:26", image: "", youtubeId: "hGVEExb1YMI", genres: ["Soul / Funk"] },
    { title: "Last Nite", artist: "The Strokes", length: "3:13", image: "", youtubeId: "Bn-lcvrMOlc", genres: ["Rock", "Indie"] },
    { title: "Walk On the Wild Side", artist: "Lou Reed", length: "4:12", image: "", youtubeId: "Qu6F-mMAQhk", genres: ["Rock"] },
    { title: "New York, I Love You but You're Bringing Me Down", artist: "LCD Soundsystem", length: "5:35", image: "", youtubeId: "c5kM3iwYVi0", genres: ["Indie", "Electronic"] },
    { title: "Vivir Mi Vida", artist: "Marc Anthony", length: "4:12", image: "", youtubeId: "79OxD7KNlYw", genres: ["Latin"] },
    { title: "Obsesión", artist: "Aventura", length: "4:12", image: "", youtubeId: "IRsUlb-Jc3s", genres: ["Latin"] },
    { title: "Big Poppa", artist: "The Notorious B.I.G.", length: "4:12", image: "", youtubeId: "o3W8vEhC8ec", genres: ["Hip-hop"] },
    { title: "The World Is Yours", artist: "Nas", length: "4:50", image: "", youtubeId: "OtcgB5wMknQ", genres: ["Hip-hop"] },
    { title: "Protect Ya Neck", artist: "Wu-Tang Clan", length: "4:52", image: "", youtubeId: "Xvbb7F2CCOU", genres: ["Hip-hop"] },
    { title: "New York", artist: "Ja Rule, Fat Joe & Jadakiss", length: "4:21", image: "", youtubeId: "jql6cfq6Fo4", genres: ["Hip-hop"] },
    { title: "Hey Ma", artist: "Cam'ron", length: "5:00", image: "", youtubeId: "iG6BKKPxO30", genres: ["Hip-hop"] },
    { title: "Autumn In New York", artist: "Frank Sinatra", length: "4:37", image: "", youtubeId: "AMeSSsZewMA", genres: ["Jazz"] },
    { title: "Stompin' At The Savoy", artist: "Ella Fitzgerald & Louis Armstrong", length: "5:12", image: "", youtubeId: "GwwHepK6BXw", genres: ["Jazz"] },
    { title: "Echoes Of Harlem", artist: "Duke Ellington", length: "3:10", image: "", youtubeId: "GFDzPv86DBU", genres: ["Jazz"] },
    { title: "52nd Street Theme", artist: "Bud Powell", length: "2:50", image: "", youtubeId: "4OCDK2L4N14", genres: ["Jazz"] },
    { title: "Broadway", artist: "Count Basie", length: "2:58", image: "", youtubeId: "X032TWlU62A", genres: ["Jazz"] },
];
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

export function pickSongs(minutes, genres) {
    const picked = genres;
    const matches = Songs.filter((song) => song.genres.some((genre) => picked.includes(genre)));
    const others = Songs.filter((song) => !matches.includes(song));
    const order = [...shuffle(matches), ...shuffle(others)];
    const target = minutes * 60;
    const playlist = [];
    let total = 0;
    let i = 0;

    while (total < target) {
        const song = order[i % order.length];
        playlist.push(song);
        total += toSeconds(song.length);
        i++;
    }
    return playlist;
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
    const [making, setMaking] = useState(false);
    const [youtubeLink, setYoutubeLink] = useState(null);

    const from = trip?.from;
    const to = trip?.to;
    const songs = trip.songs;
    const minutes = totalMinutes(songs);
    const genres = trip.genres;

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

    async function saveToYouTube() {
        setMaking(true);
        const link = await createYouTubePlaylist(
            `gloBeat: ${from} -> ${to}`, `${songs.length} songs for your ${trip.rideTime} ride!`, songs
        );
        setMaking(false);
        setYoutubeLink(link);
    }

    return (
        <div className="Playlist">
            <button className="backButton" onClick={onBack}>
                <img className="backIcon" src="WhiteBack.png" alt="" />
            </button>

            <div className="playlistHeader">
                <div className="cover">{genres[0]}</div>
                <div className="headerText">
                    <h1>{to}</h1>
                    <p>A {genres.join(", ")} mix inspired by {to}.</p>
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
                                    <img className="noteIcon" src="GrayNote.png" alt="" />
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
                                <img className="savedCheckIcon" src="BlackCheck.png" alt="" />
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

                {youtubeLink ? (
                    <a className="youtubeeButton" href={youtubeLink} target="_blank" rel="noreferrer">
                        Open on YouTube
                    </a>
                ) : (
                    <button className="youtubeeButton" onClick={saveToYouTube} disabled={making}>
                        {making ? "Creating..." : "Save to YouTube"}
                    </button>
                )}
            </div>
        </div>
    );
}

export default Playlist;