import "./Profile.css";

const PremiumFeatures = [
    "Unlimited trips",
    "No ads",
    "Early access to new features",
];

function Profile({ name = "Aron Chen", tripsUsed = 0, freeTrips = 3, isPremium = false, onUpgrade, onLogOut }) {
    const tripsLeft = freeTrips - tripsUsed;
    return (
        <div className="Profile">
            <h1 className="profileTitle">Profile</h1>

            <div className="userBox">
                <div className="userRow">
                    <div className="avatar">{name.charAt(0)}</div>
                    <div className="userText">
                        <span className="userNameRow">
                            <span className="userName">{name}</span>
                            {isPremium ?
                                <span className="planBadge premium">Premium</span> :
                                <span className="planBadge">Free plan</span>
                            }
                        </span>
                        <span className="userSub">Connected to Spotify</span>
                    </div>
                </div>

                <div className="tripsSection">
                    <div className="tripsInfo">
                        <span className="tripsLabel">Trips left</span>
                        {isPremium ?
                            <span className="tripsCount">Unlimited</span> :
                            <span className="tripsCount">{tripsLeft}/{freeTrips}</span>
                        }
                    </div>
                    <div className="tripsBar">
                        <div
                            className="tripsFill"
                            style={{ width: isPremium ? "100%" : `${(tripsLeft / freeTrips) * 100}%` }}
                        />
                    </div>
                    {!isPremium && <p className="tripsReset">Resets every Monday</p>}
                </div>
            </div>

            {!isPremium && (
                <div className="premiumBox">
                    <span className="planLabel">Premium</span>
                    <div className="planPrice">
                        <span className="priceNumber">$4.99</span>
                        <span className="priceNote">/month</span>
                    </div>
                    <ul className="featureList">
                        {PremiumFeatures.map((feature) => (
                            <li key={feature}>
                                <img className="checkIcon" src="/WhiteCheck.png" alt="" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                    <button type="button" className="getPremiumButton" onClick={onUpgrade}>
                        Subscribe
                    </button>
                </div>
            )}

            <button type="button" className="logOutButton" onClick={onLogOut}>
                Log out
            </button>
        </div>
    );
}

export default Profile;