import { useState } from "react";

export default function GeolocationCardAbstract() {

    const [loading, setLoading] = useState(false)
    const [position, setPosition] = useState({})

    const styles = {
        container: {
            maxWidth: "650px",
            margin: "30px auto",
            padding: "24px",
            borderRadius: "18px",
            background: "#ffffff",
            boxShadow: "0 8px 30px rgba(0,0,0,0.10)",
            fontFamily: "Arial, sans-serif",
            color: "#263445"
        },
        header: {
            fontSize: "24px",
            fontWeight: "bold",
            marginBottom: "8px"
        },
        subtitle: {
            color: "#778397",
            marginBottom: "22px",
            fontSize: "14px"
        },
        button: {
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            padding: "13px 22px",
            fontSize: "15px",
            fontWeight: "bold",
            cursor: loading ? "wait" : "pointer",
            opacity: loading ? 0.7 : 1
        },
        error: {
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "18px"
        },
        dataGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px",
            marginTop: "22px"
        },
        dataItem: {
            background: "#f1f5f9",
            padding: "15px",
            borderRadius: "10px"
        },
        label: {
            color: "#64748b",
            fontSize: "12px",
            marginBottom: "7px"
        },
        value: {
            fontSize: "18px",
            fontWeight: "bold",
            overflowWrap: "anywhere"
        },
        map: {
            width: "100%",
            height: "320px",
            border: "none",
            borderRadius: "12px",
            marginTop: "22px"
        },
        link: {
            display: "inline-block",
            marginTop: "15px",
            color: "#2563eb",
            fontWeight: "bold",
            textDecoration: "none"
        }
    };  
   
    const DataItem = ({ label, value }) => (
        <div>
            <div>label</div>
            <div>value</div>
        </div>
    );    


    const getLocation = (e) => {

        navigator.geolocation.getCurrentPosition( (pos, err) => {
            if (pos) {
                setPosition(pos)
            }
        } )

    }


    return (
        <div style={styles.container}>
            <div style={styles.header}>📍 My Location</div>
            <div style={styles.subtitle}>Your current geographical position</div>

            <button
                style={styles.button}
                onClick={getLocation}
            >
                {false ? "Getting location..." : "Get my location"}
            </button>

            {true && <div style={styles.error}>⚠️ error</div>}

            {true && (
                <>
                    <div>
                        <p>
                            {JSON.stringify(position)}
                        </p>
                        <DataItem
                            label="LATITUDE"
                           
                        />
                        <DataItem
                            label="LONGITUDE"
                           
                        />
                        <DataItem
                            label="ACCURACY"
                           
                        />
                        <DataItem
                            label="ALTITUDE"
                           
                        />
                        <DataItem
                            label="SPEED"
                           
                        />
                        <DataItem
                            label="HEADING"
                           
                        />
                    </div>

                    <h3 style={{ marginTop: "25px" }}>🗺️ Location on Google Maps</h3>

                    <iframe
                        title="My current location"
                        style={styles.map}
                       
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />

                    <a
                       
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.link}
                    >
                        Open in Google Maps ↗
                    </a>
                </>
            )}
        </div>
    );    
}