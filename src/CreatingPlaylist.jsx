import { useState, useEffect } from "react";
import "./CreatingPlaylist.css";

const Genres = [
    "Pop", "R&B", "Hip-hop", "K-pop", "Latin", "Reggaeton",
    "Afrobeats", "Reggae", "Jazz", "Soul / Funk", "Indie", "Rock",
    "Metal", "Country", "Electronic", "Lo-fi", "Classical",
];

const Modes = [
    { type: "Subway", time: "30 min", icon: "/subway.png" },
    { type: "Bus", time: "1 hr", icon: "/bus.png" },
    { type: "Walk", time: "2 hr 30 min", icon: "/walking.png" },
    { type: "Bike", time: "50 min", icon: "/bike.png" },
    { type: "Car", time: "25 min", icon: "/car.png" },
];

function CreatingPlaylist({ onCreatePlaylist, savedTrip, currentTripInfo }) {
    const [from, setFrom] = useState(savedTrip?.from || "");
    const [to, setTo] = useState(savedTrip?.to || "");
    const [mode, setMode] = useState(savedTrip?.mode || "Subway");
    const [picked, setPicked] = useState(savedTrip?.genres || ["Pop"]);

    const rideTime = Modes.find((m) => m.type === mode).time;

    const canCreatePlaylist = from.trim() !== "" && to.trim() !== "" && picked.length > 0;

    useEffect(() => {
        currentTripInfo({ from, to, mode, rideTime, genres: picked });
    }, [from, to, mode, rideTime, picked, currentTripInfo]);

    function toggleGenre(genre) {
        if (picked.includes(genre)) {
            setPicked(picked.filter((g) => g !== genre));
        } else {
            setPicked([...picked, genre]);
        }
    }

    return (
        <div className="CreatingPlaylist">
            <h1 className="title">Where to today?</h1>

            <div className="tripBox">
                <div className="route">
                    <div className="routeLine">
                        <span className="dotStart" />
                        <span className="dashes" />
                        <span className="dotEnd" />
                    </div>
                    <div className="routeInputs">
                        <input
                            className="tripInput"
                            placeholder="Your location"
                            value={from}
                            onChange={(e) => setFrom(e.target.value)}
                        />
                        <input
                            className="tripInput"
                            placeholder="Destination"
                            value={to}
                            onChange={(e) => setTo(e.target.value)}
                        />
                    </div>
                </div>

                <div className="modes">
                    {Modes.map((m) => (
                        <button
                            key={m.type}
                            className={m.type === mode ? "modeButton selected" : "modeButton"}
                            onClick={() => setMode(m.type)}
                        >
                            <img className="modeIcon" src={m.icon} alt="" />
                            <span>{m.type}</span>
                        </button>
                    ))}
                </div>

                <div className="rideTime">
                    <span className="rideLabel">Ride time</span>
                    <span className="rideValue">{rideTime}</span>
                </div>
            </div>

            <div className="genreBox">
                <div className="genreHeader">
                    <h2>Genres</h2>
                    <span>{picked.length} selected</span>
                </div>

                <div className="genres">
                    {Genres.map((genre) => (
                        <button
                            key={genre}
                            className={picked.includes(genre) ? "genreButton selected" : "genreButton"}
                            onClick={() => toggleGenre(genre)}
                        >
                            {genre}
                        </button>
                    ))}
                </div>
            </div>

            <button
                className="createButton"
                disabled={!canCreatePlaylist}
                onClick={() => onCreatePlaylist({ from, to, mode, rideTime, genres: picked })}
            >
                Create Playlist
            </button>
        </div>
    );
}

export default CreatingPlaylist;