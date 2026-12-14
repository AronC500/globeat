import { useState } from "react";
import OpeningScreen from "./OpeningScreen.jsx";
import CreatingPlaylist from "./CreatingPlaylist.jsx";
import Playlist, { pickSongs, rideMinutes } from "./Playlist.jsx";
import SavedTrips from "./SavedTrips.jsx";
import TabBar from "./TabBar.jsx";
import Profile from "./Profile.jsx";
import OutOfTripsPopup from "./OutOfTripsPopup.jsx";
import Privacy from "./Privacy.jsx";
import './App.css'

const FreeTrips = 3;

function App() {
    const [screen, setScreen] = useState("opening");
    const [trip, setTrip] = useState(null);
    const [savedTrips, setSavedTrips] = useState([]);
    const [tripsUsed, setTripsUsed] = useState(0);
    const [showOutOfTrips, setShowOutOfTrips] = useState(false);
    const [isPremium, setIsPremium] = useState(false);
    const [tripTab, setTripTab] = useState("creatingPlaylist");

    function saveTrip(newTrip) {
        setSavedTrips([newTrip, ...savedTrips]);
    }

    function removeTrip(trip) {
        setSavedTrips(savedTrips.filter((currentTrip) => currentTrip !== trip));
    }

    function makePlaylist(newTrip) {
        setTrip({ ...newTrip, songs: pickSongs(rideMinutes(newTrip.rideTime), newTrip.genres) });
        setTripTab("playlist");
        setScreen("playlist");
    }

    function newScreen(tab) {
        if (tab === "creatingPlaylist") {
            setScreen(tripTab);
        } else {
            setScreen(tab);
        }
    }

    const showPrivacy = new URLSearchParams(window.location.search).has("privacy");

    return (
        showPrivacy ? (
            <div className="pageOverlay">
                <Privacy />
            </div>) :
            screen === "creatingPlaylist" ? (
                <div className="pageOverlay">
                    <CreatingPlaylist
                        savedTrip={trip}
                        currentTripInfo={setTrip}
                        onCreatePlaylist={(newTrip) => {
                            if (!isPremium && tripsUsed >= FreeTrips) {
                                setShowOutOfTrips(true);
                                return;
                            }
                            if (!isPremium) {
                                setTripsUsed(tripsUsed + 1);
                            }
                            makePlaylist(newTrip);
                        }}
                    />
                    <TabBar active="creatingPlaylist" onChange={newScreen} />

                    {showOutOfTrips && (
                        <OutOfTripsPopup
                            freeTrips={FreeTrips}
                            onClose={() => setShowOutOfTrips(false)}
                            onUpgrade={() => {
                                setIsPremium(true);
                                setShowOutOfTrips(false);
                                makePlaylist(trip);
                            }}
                        />
                    )}
                </div>
            ) : screen === "playlist" ? (
                <div className="pageOverlay">
                    <Playlist
                        trip={trip}
                        isSaved={savedTrips.includes(trip)}
                        onBack={() => {
                            setTripTab("creatingPlaylist");
                            setScreen("creatingPlaylist");
                        }}
                        onSave={saveTrip}
                        onUnsave={removeTrip}
                        onViewSaved={() => setScreen("saved")}
                    />
                    <TabBar active="creatingPlaylist" onChange={newScreen} />
                </div>
            ) : screen === "saved" ? (
                <div className="pageOverlay">
                    <SavedTrips
                        trips={savedTrips}
                        SelectTrip={(savedTrip) => {
                            setTrip(savedTrip);
                            setTripTab("creatingPlaylist");
                            setScreen("creatingPlaylist");
                        }}
                    />
                    <TabBar active="saved" onChange={newScreen} />
                </div>
            ) : screen === "profile" ? (
                <div className="pageOverlay">
                    <Profile
                        tripsUsed={tripsUsed}
                        freeTrips={FreeTrips}
                        onLogOut={() => setScreen("opening")}
                        isPremium={isPremium}
                        onUpgrade={() => setIsPremium(true)}
                    />
                    <TabBar active="profile" onChange={newScreen} />
                </div>
            ) : (
                <OpeningScreen onClick={() => setScreen("creatingPlaylist")} />
            )
    );
}

export default App;