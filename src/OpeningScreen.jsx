import './OpeningScreen.css'

function OpeningScreen({ onClick }) {
  return (
    <div className="OpeningScreen">
      <img className="logo" src="/GlobeatImage.png" alt="Globeat logo" />
      <div className="appStuff">
        <div className="logoName">
          gloBeat
        </div>
        <div className="description">
          Travel the world one song at a time.
        </div>
      </div>
      <button className="SpotifyContinue" onClick={onClick}>
        <img className="SpotifyLogo" src="/spotifyLogo.png" alt="" />
        Continue with Spotify
      </button>
    </div>
  )
}

export default OpeningScreen