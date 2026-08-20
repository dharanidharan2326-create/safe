/* =========================================
   SAFE REACH DASHBOARD
========================================= */


/* =========================================
   USER
========================================= */

let currentUser = null;

try {

    currentUser =
        JSON.parse(
            localStorage.getItem(
                "safeReachCurrentUser"
            )
        );

} catch {

    currentUser = null;

}


if (!currentUser) {

    window.location.href = "index.html";

}


/* =========================================
   ELEMENTS
========================================= */

const sidebar =
    document.getElementById("sidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");

const mobileMenu =
    document.getElementById("mobileMenu");

const logoutButton =
    document.getElementById("logoutButton");

const navItems =
    document.querySelectorAll(".nav-item");

const sections =
    document.querySelectorAll(".dashboard-section");


const pageTitle =
    document.getElementById("pageTitle");

const pageSubtitle =
    document.getElementById("pageSubtitle");


const sidebarUserName =
    document.getElementById("sidebarUserName");

const sidebarUserEmail =
    document.getElementById("sidebarUserEmail");

const topbarUserName =
    document.getElementById("topbarUserName");

const sidebarAvatar =
    document.getElementById("sidebarAvatar");

const topbarAvatar =
    document.getElementById("topbarAvatar");


/* JOURNEY */

const fromLocation =
    document.getElementById("fromLocation");

const toLocation =
    document.getElementById("toLocation");

const currentLocationButton =
    document.getElementById(
        "currentLocationButton"
    );

const clearDestination =
    document.getElementById(
        "clearDestination"
    );

const findRouteButton =
    document.getElementById(
        "findRouteButton"
    );

const startJourneyButton =
    document.getElementById(
        "startJourneyButton"
    );

const routeMessage =
    document.getElementById(
        "routeMessage"
    );


/* STATS */

const locationStat =
    document.getElementById("locationStat");

const journeyStat =
    document.getElementById("journeyStat");

const contactStat =
    document.getElementById("contactStat");

const safetyLocation =
    document.getElementById(
        "safetyLocation"
    );

const safetyJourney =
    document.getElementById(
        "safetyJourney"
    );

const safetyContacts =
    document.getElementById(
        "safetyContacts"
    );

const safetyStatusTitle =
    document.getElementById(
        "safetyStatusTitle"
    );

const safetyStatusText =
    document.getElementById(
        "safetyStatusText"
    );


/* MAP */

let map = null;

let currentMarker = null;

let destinationMarker = null;

let routeLine = null;

let currentPosition = null;


/* CONTACT */

const addContactButton =
    document.getElementById(
        "addContactButton"
    );

const contactsGrid =
    document.getElementById(
        "contactsGrid"
    );

const contactModal =
    document.getElementById(
        "contactModal"
    );

const closeContactModal =
    document.getElementById(
        "closeContactModal"
    );

const contactForm =
    document.getElementById(
        "contactForm"
    );


/* SOS */

const sosButton =
    document.getElementById(
        "sosButton"
    );

const safetySosButton =
    document.getElementById(
        "safetySosButton"
    );

const sosModal =
    document.getElementById(
        "sosModal"
    );

const closeSosModal =
    document.getElementById(
        "closeSosModal"
    );

const shareEmergencyLocation =
    document.getElementById(
        "shareEmergencyLocation"
    );

const sosLocation =
    document.getElementById(
        "sosLocation"
    );


/* TOAST */

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById(
        "toastMessage"
    );


/* =========================================
   USER DISPLAY
========================================= */

function getInitials(name) {

    if (!name) {
        return "U";
    }

    return name
        .split(" ")
        .map(word => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

}


function displayUser() {

    const name =
        currentUser.name || "User";

    const email =
        currentUser.email || "user@example.com";


    sidebarUserName.textContent = name;

    sidebarUserEmail.textContent = email;

    topbarUserName.textContent = name;

    sidebarAvatar.textContent =
        getInitials(name);

    topbarAvatar.textContent =
        getInitials(name);

}


displayUser();


/* =========================================
   NAVIGATION
========================================= */

const sectionInfo = {

    overview: {
        title: "Dashboard",
        subtitle:
            "Stay safe on every journey."
    },

    journey: {
        title: "My Journey",
        subtitle:
            "Manage your current journey."
    },

    contacts: {
        title: "Emergency Contacts",
        subtitle:
            "Keep your trusted people close."
    },

    safety: {
        title: "Safety Center",
        subtitle:
            "Your personal safety tools."
    }

};


function showSection(sectionName) {

    sections.forEach(section => {

        section.classList.remove("active");

    });


    const target =
        document.getElementById(
            sectionName + "Section"
        );


    if (target) {

        target.classList.add("active");

    }


    navItems.forEach(item => {

        item.classList.remove("active");

        if (
            item.dataset.section ===
            sectionName
        ) {

            item.classList.add("active");

        }

    });


    const info =
        sectionInfo[sectionName];


    if (info) {

        pageTitle.textContent =
            info.title;

        pageSubtitle.textContent =
            info.subtitle;

    }


    sidebar.classList.remove("open");

    sidebarOverlay.classList.remove("open");


    if (
        sectionName === "overview" &&
        map
    ) {

        setTimeout(function() {

            map.invalidateSize();

        }, 200);

    }

}


navItems.forEach(item => {

    item.addEventListener(
        "click",
        function() {

            showSection(
                item.dataset.section
            );

        }
    );

});


/* DATA-GO-SECTION BUTTONS */

document
    .querySelectorAll("[data-go-section]")
    .forEach(button => {

        button.addEventListener(
            "click",
            function() {

                showSection(
                    button.dataset.goSection
                );

            }
        );

    });


/* MOBILE SIDEBAR */

mobileMenu.addEventListener(
    "click",
    function() {

        sidebar.classList.toggle("open");

        sidebarOverlay.classList.toggle(
            "open"
        );

    }
);


sidebarOverlay.addEventListener(
    "click",
    function() {

        sidebar.classList.remove("open");

        sidebarOverlay.classList.remove(
            "open"
        );

    }
);


/* =========================================
   LOGOUT
========================================= */

logoutButton.addEventListener(
    "click",
    function() {

        localStorage.removeItem(
            "safeReachCurrentUser"
        );

        window.location.href =
            "index.html";

    }
);


/* =========================================
   TOAST
========================================= */

let toastTimer = null;


function showToast(message, icon = "✓") {

    document.getElementById(
        "toastIcon"
    ).textContent = icon;

    toastMessage.textContent =
        message;

    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer = setTimeout(
        function() {

            toast.classList.remove(
                "show"
            );

        },
        3000
    );

}


/* =========================================
   CONTACT STORAGE
========================================= */

function contactStorageKey() {

    return (
        "safeReachContacts_" +
        currentUser.id
    );

}


function getContacts() {

    try {

        return JSON.parse(
            localStorage.getItem(
                contactStorageKey()
            )
        ) || [];

    } catch {

        return [];

    }

}


function saveContacts(contacts) {

    localStorage.setItem(
        contactStorageKey(),
        JSON.stringify(contacts)
    );

}


/* =========================================
   RENDER CONTACTS
========================================= */

function escapeHtml(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


function renderContacts() {

    const contacts =
        getContacts();


    contactStat.textContent =
        `${contacts.length} saved`;

    safetyContacts.textContent =
        contacts.length;


    if (contacts.length === 0) {

        contactsGrid.innerHTML = `

            <div class="contact-card">

                <div class="empty-state">

                    <div>👥</div>

                    <h3>
                        No Emergency Contacts
                    </h3>

                    <p>
                        Add a trusted person for your journey.
                    </p>

                    <button
                        class="primary-button"
                        id="emptyAddContact"
                    >
                        Add Contact
                    </button>

                </div>

            </div>

        `;


        document
            .getElementById(
                "emptyAddContact"
            )
            .addEventListener(
                "click",
                openContactModal
            );


        return;

    }


    contactsGrid.innerHTML =
        contacts.map(
            contact => {

                const initials =
                    getInitials(
                        contact.name
                    );


                return `

                    <div
                        class="contact-card"
                        data-contact-id="${escapeHtml(contact.id)}"
                    >

                        <div class="contact-card-header">

                            <div class="contact-avatar">
                                ${escapeHtml(initials)}
                            </div>

                            <div>

                                <h3>
                                    ${escapeHtml(contact.name)}
                                </h3>

                                <small>
                                    ${escapeHtml(contact.relation)}
                                </small>

                            </div>

                        </div>


                        <div class="contact-phone">

                            📞
                            ${escapeHtml(contact.phone)}

                        </div>


                        <div class="contact-actions">

                            <a
                                class="call-button"
                                href="tel:${escapeHtml(contact.phone)}"
                            >
                                📞 Call
                            </a>

                            <button
                                class="delete-button"
                                data-delete-contact="${escapeHtml(contact.id)}"
                            >
                                🗑 Delete
                            </button>

                        </div>

                    </div>

                `;

            }
        )
        .join("");


    document
        .querySelectorAll(
            "[data-delete-contact]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                function() {

                    deleteContact(
                        button.dataset.deleteContact
                    );

                }
            );

        });

}


function deleteContact(id) {

    const contacts =
        getContacts();


    const updated =
        contacts.filter(
            contact =>
                contact.id !== id
        );


    saveContacts(updated);

    renderContacts();

    showToast(
        "Emergency contact removed.",
        "✓"
    );

}


/* =========================================
   CONTACT MODAL
========================================= */

function openContactModal() {

    contactModal.classList.remove(
        "hidden"
    );

}


function closeContactModalFunction() {

    contactModal.classList.add(
        "hidden"
    );

    contactForm.reset();

}


addContactButton.addEventListener(
    "click",
    openContactModal
);


closeContactModal.addEventListener(
    "click",
    closeContactModalFunction
);


contactModal.addEventListener(
    "click",
    function(event) {

        if (
            event.target ===
            contactModal
        ) {

            closeContactModalFunction();

        }

    }
);


/* =========================================
   ADD CONTACT
========================================= */

contactForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document
                .getElementById(
                    "contactName"
                )
                .value
                .trim();


        const phone =
            document
                .getElementById(
                    "contactPhone"
                )
                .value
                .trim();


        const relation =
            document
                .getElementById(
                    "contactRelation"
                )
                .value;


        if (!name || !phone) {

            return;

        }


        const contacts =
            getContacts();


        contacts.push({

            id:
                Date.now().toString(),

            name,

            phone,

            relation

        });


        saveContacts(contacts);

        renderContacts();

        closeContactModalFunction();

        showToast(
            "Emergency contact saved.",
            "✓"
        );

    }
);


/* =========================================
   MAP
========================================= */

function initializeMap() {

    if (
        typeof L === "undefined"
    ) {

        return;

    }


    /*
     * Default map location:
     * Madurai, Tamil Nadu.
     *
     * This is only the initial map position.
     * The browser's actual location is used
     * when the user presses Locate Me.
     */

    const defaultLatitude =
        9.9252;

    const defaultLongitude =
        78.1198;


    map = L.map("map").setView(
        [
            defaultLatitude,
            defaultLongitude
        ],
        13
    );


    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution:
                '&copy; OpenStreetMap contributors'
        }
    ).addTo(map);

}


/* =========================================
   LOCATION
========================================= */

function requestLocation(
    successCallback
) {

    if (
        !navigator.geolocation
    ) {

        showToast(
            "Geolocation is not supported by this browser.",
            "!"
        );

        return;

    }


    currentLocationButton.disabled =
        true;


    currentLocationButton.textContent =
        "⏳";


    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;


            currentPosition = {
                latitude,
                longitude
            };


            fromLocation.value =
                `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;


            updateCurrentMarker(
                latitude,
                longitude
            );


            locationStat.textContent =
                "Detected";

            safetyLocation.textContent =
                `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;


            currentLocationButton.disabled =
                false;

            currentLocationButton.textContent =
                "📍";


            showToast(
                "Your current location was detected.",
                "📍"
            );


            if (successCallback) {

                successCallback(
                    latitude,
                    longitude
                );

            }

        },


        function(error) {

            currentLocationButton.disabled =
                false;

            currentLocationButton.textContent =
                "📍";


            let message =
                "Unable to get your location.";


            if (
                error.code ===
                error.PERMISSION_DENIED
            ) {

                message =
                    "Location permission was denied.";

            } else if (
                error.code ===
                error.POSITION_UNAVAILABLE
            ) {

                message =
                    "Location information is unavailable.";

            } else if (
                error.code ===
                error.TIMEOUT
            ) {

                message =
                    "Location request timed out.";

            }


            showToast(
                message,
                "!"
            );

        },


        {
            enableHighAccuracy: true,

            timeout: 15000,

            maximumAge: 0

        }

    );

}


function updateCurrentMarker(
    latitude,
    longitude
) {

    if (!map) {
        return;
    }


    if (currentMarker) {

        currentMarker.setLatLng([
            latitude,
            longitude
        ]);

    } else {

        currentMarker =
            L.marker([
                latitude,
                longitude
            ])
            .addTo(map)
            .bindPopup(
                "<strong>You are here</strong>"
            );

    }


    map.setView(
        [
            latitude,
            longitude
        ],
        15
    );

}


currentLocationButton.addEventListener(
    "click",
    function() {

        requestLocation();

    }
);


/* =========================================
   CENTER MAP
========================================= */

document
    .getElementById(
        "centerMapButton"
    )
    .addEventListener(
        "click",
        function() {

            if (
                currentPosition
            ) {

                map.setView(
                    [
                        currentPosition.latitude,
                        currentPosition.longitude
                    ],
                    16
                );

            } else {

                requestLocation();

            }

        }
    );


/* =========================================
   DESTINATION GEOCODING
========================================= */

async function geocodePlace(
    place
) {

    const url =
        "https://nominatim.openstreetmap.org/search?" +
        new URLSearchParams({

            q: place,

            format: "json",

            limit: "1"

        });


    try {

        const response =
            await fetch(url, {
                headers: {
                    "Accept":
                        "application/json"
                }
            });


        if (!response.ok) {

            throw new Error(
                "Geocoding failed"
            );

        }


        const data =
            await response.json();


        if (!data.length) {

            return null;

        }


        return {

            latitude:
                parseFloat(
                    data[0].lat
                ),

            longitude:
                parseFloat(
                    data[0].lon
                ),

            name:
                data[0].display_name

        };

    } catch {

        return null;

    }

}


/* =========================================
   FIND ROUTE
========================================= */

findRouteButton.addEventListener(
    "click",
    async function() {

        const from =
            fromLocation.value.trim();

        const to =
            toLocation.value.trim();


        if (!from) {

            showMessage(
                routeMessage,
                "Please enter your starting location or use your current location.",
                "error"
            );

            requestLocation();

            return;

        }


        if (!to) {

            showMessage(
                routeMessage,
                "Please enter a destination.",
                "error"
            );

            return;

        }


        findRouteButton.disabled =
            true;

        findRouteButton.textContent =
            "Searching...";


        let startCoordinates =
            currentPosition;


        /*
         * If current GPS location is not available,
         * try to geocode the From location.
         */

        if (!startCoordinates) {

            startCoordinates =
                await geocodePlace(
                    from
                );

        }


        if (!startCoordinates) {

            showMessage(
                routeMessage,
                "Could not find the starting location.",
                "error"
            );

            findRouteButton.disabled =
                false;

            findRouteButton.textContent =
                "🗺️ Find Route";

            return;

        }


        const destination =
            await geocodePlace(
                to
            );


        if (!destination) {

            showMessage(
                routeMessage,
                "Destination could not be found. Try a more specific place name.",
                "error"
            );

            findRouteButton.disabled =
                false;

            findRouteButton.textContent =
                "🗺️ Find Route";

            return;

        }


        drawRoute(
            startCoordinates.latitude,
            startCoordinates.longitude,
            destination.latitude,
            destination.longitude,
            destination.name
        );


        showMessage(
            routeMessage,
            "Destination found and route displayed.",
            "success"
        );


        findRouteButton.disabled =
            false;

        findRouteButton.textContent =
            "🗺️ Find Route";

    }
);


/* =========================================
   DRAW ROUTE
========================================= */

function drawRoute(
    startLat,
    startLng,
    destinationLat,
    destinationLng,
    destinationName
) {

    if (!map) {
        return;
    }


    if (destinationMarker) {

        map.removeLayer(
            destinationMarker
        );

    }


    if (routeLine) {

        map.removeLayer(
            routeLine
        );

    }


    destinationMarker =
        L.marker([
            destinationLat,
            destinationLng
        ])
        .addTo(map)
        .bindPopup(
            `<strong>Destination</strong><br>${destinationName}`
        );


    /*
     * Frontend demonstration route.
     *
     * This draws a direct line between
     * the two points.
     *
     * A real road-following route should
     * use a routing service such as
     * OSRM, GraphHopper or Google Maps.
     */

    routeLine =
        L.polyline(
            [
                [
                    startLat,
                    startLng
                ],

                [
                    destinationLat,
                    destinationLng
                ]

            ],
            {
                color: "#0f766e",

                weight: 5,

                opacity: 0.8,

                dashArray: "10 8"
            }
        )
        .addTo(map);


    map.fitBounds(
        routeLine.getBounds(),
        {
            padding: [
                40,
                40
            ]
        }
    );

}


/* =========================================
   CLEAR DESTINATION
========================================= */

clearDestination.addEventListener(
    "click",
    function() {

        toLocation.value = "";

        if (destinationMarker) {

            map.removeLayer(
                destinationMarker
            );

            destinationMarker = null;

        }


        if (routeLine) {

            map.removeLayer(
                routeLine
            );

            routeLine = null;

        }


        routeMessage.textContent = "";

    }
);


/* =========================================
   START JOURNEY
========================================= */

let journeyActive = false;


startJourneyButton.addEventListener(
    "click",
    function() {

        const from =
            fromLocation.value.trim();

        const to =
            toLocation.value.trim();


        if (!from || !to) {

            showMessage(
                routeMessage,
                "Please enter both From and To locations.",
                "error"
            );

            return;

        }


        journeyActive =
            !journeyActive;


        if (journeyActive) {

            startJourneyButton.textContent =
                "■ Stop Journey";

            startJourneyButton.style.background =
                "#fee2e2";

            startJourneyButton.style.color =
                "#b91c1c";


            journeyStat.textContent =
                "Active";

            safetyJourney.textContent =
                "Active";


            safetyStatusTitle.textContent =
                "Journey Active";

            safetyStatusText.textContent =
                "Your planned journey is currently active.";


            showToast(
                "Safe journey started.",
                "🛡️"
            );


            renderActiveJourney();

        } else {

            startJourneyButton.textContent =
                "▶ Start Journey";

            startJourneyButton.style.background =
                "";

            startJourneyButton.style.color =
                "";


            journeyStat.textContent =
                "Not started";

            safetyJourney.textContent =
                "Inactive";


            safetyStatusTitle.textContent =
                "You're Safe";

            safetyStatusText.textContent =
                "No active journey.";


            showToast(
                "Journey stopped.",
                "✓"
            );


            renderActiveJourney();

        }

    }
);


/* =========================================
   ACTIVE JOURNEY
========================================= */

function renderActiveJourney() {

    const card =
        document.getElementById(
            "activeJourneyCard"
        );


    if (!journeyActive) {

        card.innerHTML = `

            <div class="empty-state">

                <div>🧭</div>

                <h3>
                    No Active Journey
                </h3>

                <p>
                    Start a journey from the Overview section.
                </p>

                <button
                    class="primary-button"
                    data-go-section="overview"
                >
                    Plan Journey
                </button>

            </div>

        `;


        card
            .querySelector(
                "[data-go-section]"
            )
            .addEventListener(
                "click",
                function() {

                    showSection(
                        "overview"
                    );

                }
            );


        return;

    }


    card.innerHTML = `

        <div style="width:100%">

            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                margin-bottom:20px;
            ">

                <div>

                    <span style="
                        color:#059669;
                        font-size:12px;
                        font-weight:700;
                    ">
                        ● ACTIVE JOURNEY
                    </span>

                    <h3 style="
                        margin-top:6px;
                    ">
                        Safe journey in progress
                    </h3>

                </div>

                <span style="font-size:35px">
                    🛡️
                </span>

            </div>


            <div style="
                background:#f8fafc;
                border-radius:12px;
                padding:18px;
            ">

                <div style="
                    margin-bottom:15px;
                ">

                    <small style="
                        color:#98a2b3;
                    ">
                        FROM
                    </small>

                    <div style="
                        font-weight:600;
                        margin-top:4px;
                    ">
                        ${escapeHtml(
                            fromLocation.value
                        )}
                    </div>

                </div>


                <div style="
                    border-left:2px dashed #d1d5db;
                    height:20px;
                    margin-left:5px;
                    margin-bottom:15px;
                "></div>


                <div>

                    <small style="
                        color:#98a2b3;
                    ">
                        TO
                    </small>

                    <div style="
                        font-weight:600;
                        margin-top:4px;
                    ">
                        ${escapeHtml(
                            toLocation.value
                        )}
                    </div>

                </div>

            </div>

        </div>

    `;

}


/* =========================================
   SOS
========================================= */

function openSosModal() {

    sosModal.classList.remove(
        "hidden"
    );

}


function closeSosModalFunction() {

    sosModal.classList.add(
        "hidden"
    );

}


sosButton.addEventListener(
    "click",
    openSosModal
);


safetySosButton.addEventListener(
    "click",
    openSosModal
);


closeSosModal.addEventListener(
    "click",
    closeSosModalFunction
);


sosModal.addEventListener(
    "click",
    function(event) {

        if (
            event.target ===
            sosModal
        ) {

            closeSosModalFunction();

        }

    }
);


/* =========================================
   SOS LOCATION
========================================= */

shareEmergencyLocation.addEventListener(
    "click",
    function() {

        requestLocation(
            function(
                latitude,
                longitude
            ) {

                sosLocation.innerHTML = `

                    <strong>
                        Current Location
                    </strong>

                    <br><br>

                    Latitude:
                    ${latitude.toFixed(6)}

                    <br>

                    Longitude:
                    ${longitude.toFixed(6)}

                `;

            }
        );

    }
);


/* =========================================
   SAFETY LOCATION BUTTON
========================================= */

document
    .getElementById(
        "safetyLocationButton"
    )
    .addEventListener(
        "click",
        function() {

            requestLocation();

            showSection(
                "overview"
            );

        }
    );


/* =========================================
   NOTIFICATION
========================================= */

document
    .getElementById(
        "notificationButton"
    )
    .addEventListener(
        "click",
        function() {

            showToast(
                "No new safety notifications.",
                "🔔"
            );

        }
    );


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayUser();

        initializeMap();

        renderContacts();

        renderActiveJourney();

    }
);