import "./OutOfTripsPopup.css";

function OutOfTripsPopup({ freeTrips = 3, onUpgrade, onClose }) {
    return (
        <div className="sheetOverlay">
            <div className="sheetTop" onClick={onClose} />
            <div className="sheetBottom">
                <div className="sheetGrab" />
                <h2 className="sheetTitle">You're out of free trips</h2>
                <p className="sheetText">
                    You've used all {freeTrips} free trips this week. They reset Monday.
                </p>
                <div className="sheetTripsRow">
                    <span>Trips left</span>
                    <span className="sheetCount">0/{freeTrips}</span>
                </div>
                <div className="sheetBar" />

                <button className="sheetPremiumButton" onClick={onUpgrade}>
                    Get Premium · $4.99/mo
                </button>
                <div className="sheetLaterBox">
                    <button className="sheetLaterButton" onClick={onClose}>
                        Maybe later
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OutOfTripsPopup;