import "./Privacy.css";

function Privacy() {
    return (
        <div className="Privacy">
            <div className="privacyHeader">
                <h1>Privacy Policy</h1>
                <p>gloBeat is a class project that makes playlists for your trips.</p>
            </div>

            <div className="privacyBox">
                <h2>What we access</h2>
                <p>
                    If you sign in with Google, gloBeat asks for permission to manage your
                    YouTube account so it can create a playlist and add the songs from your trip.
                </p>
            </div>

            <div className="privacyBox">
                <h2>What we do with it</h2>
                <p>
                    gloBeat only uses this permission to create the playlist you asked for.
                    We don't read your other YouTube data, and we don't store your Google
                    information on any server.
                </p>
            </div>

            <div className="privacyBox">
                <h2>How to remove access</h2>
                <p>
                    You can remove gloBeat's access anytime at{" "}
                    <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>.
                </p>
            </div>

            <div className="privacyBox">
                <h2>Contact</h2>
                <p>
                    Questions? Email{" "}
                    <a href="mailto:aronchen500@gmail.com">aronchen500@gmail.com</a>
                </p>
            </div>

            <a className="privacyBackButton" href="./">Back to gloBeat</a>
        </div>
    );
}

export default Privacy;