import { useState } from "react";
import "./SavedTrips.css";

const ModeIcons = {
    Subway: "/subway.png",
    Bus: "/bus.png",
    Walk: "/walking.png",
    Bike: "/bike.png",
    Car: "/car.png",
};

function SavedTrips({ trips, SelectTrip }) {
    const [query, setQuery] = useState("");

    const cleanedQuery = query.trim().toLowerCase();
    const shownTrips = trips.filter((trip) => {
        if (cleanedQuery === "") {
            return true;
        }
        const text = `${trip.from} ${trip.to} ${trip.mode} ${trip.genres.join(" ")}`.toLowerCase();
        return text.includes(cleanedQuery);
    });

    const tripCount = cleanedQuery === "" ? `${trips.length} trips` : `${shownTrips.length} of ${trips.length} trips`;

    return (
        <div className="SavedTrips">
            <div className="savedHeader">
                <div>
                    <h1>Saved trips</h1>
                    <p>{tripCount}</p>
                </div>

            </div>

            <label className="searchBar">
                <img className="searchIcon" src="/GraySearch.png" alt="" />
                <input
                    placeholder="Search trips"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </label>

            <p className="hint">Tap a trip to fill in your route. You'll get new songs every ride.</p>

            <div className="tripList">
                {shownTrips.map((trip, index) => (
                    <button
                        className="tripRow"
                        key={`${trip.from}-${trip.to}-${index}`}
                        onClick={() => SelectTrip(trip)}
                    >
                        <span className="mode">
                            <img className="tripModeIcon" src={ModeIcons[trip.mode]} alt="" />
                        </span>
                        <span className="tripText">
                            <span className="tripRoute">{trip.from} {"->"} {trip.to}</span>
                            <span className="tripInfo">
                                {trip.genres[0]} playlist · <span className="tripTime">{trip.rideTime}</span>
                            </span>
                        </span>
                        <img className="rowArrow" src="/GrayArrow.png" alt="" />
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SavedTrips;