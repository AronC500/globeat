import "./TabBar.css";

const Tabs = [
    { type: "creatingPlaylist", label: "New trip", icon: "Trip" },
    { type: "saved", label: "Saved", icon: "Save" },
    { type: "profile", label: "Profile", icon: "Profile" },
];

function TabBar({ active, onChange }) {
    return (
        <nav className="TabBar" >
            {Tabs.map((tab) => {
                const isActive = active === tab.type;
                return (
                    <button
                        key={tab.type}
                        className={isActive ? "tab active" : "tab"}
                        onClick={() => onChange(tab.type)}
                    >
                        <img
                            className="tabIcon"
                            src={isActive ? `/White${tab.icon}.png` : `/Gray${tab.icon}.png`}
                        />
                        <span>{tab.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}

export default TabBar;