/* =========================================
   SAFE REACH AUTHENTICATION FRONTEND
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const loginSection =
    document.getElementById("loginSection");

const signupSection =
    document.getElementById("signupSection");

const loginForm =
    document.getElementById("loginForm");

const signupForm =
    document.getElementById("signupForm");

const showSignup =
    document.getElementById("showSignup");

const showLogin =
    document.getElementById("showLogin");

const loginMessage =
    document.getElementById("loginMessage");

const signupMessage =
    document.getElementById("signupMessage");

const loginPassword =
    document.getElementById("loginPassword");

const signupPassword =
    document.getElementById("signupPassword");

const loginPasswordToggle =
    document.getElementById("loginPasswordToggle");

const signupPasswordToggle =
    document.getElementById("signupPasswordToggle");

const forgotPassword =
    document.getElementById("forgotPassword");

const forgotModal =
    document.getElementById("forgotModal");

const closeForgotModal =
    document.getElementById("closeForgotModal");

const resetPasswordButton =
    document.getElementById("resetPasswordButton");

const resetEmail =
    document.getElementById("resetEmail");

const resetMessage =
    document.getElementById("resetMessage");


/* =========================================
   HELPERS
========================================= */

function showMessage(element, message, type) {

    element.textContent = message;

    element.className =
        "form-message " +
        (type === "success"
            ? "message-success"
            : "message-error");
}


function getUsers() {

    try {

        return JSON.parse(
            localStorage.getItem("safeReachUsers")
        ) || [];

    } catch {

        return [];

    }
}


function saveUsers(users) {

    localStorage.setItem(
        "safeReachUsers",
        JSON.stringify(users)
    );

}


function generateId() {

    return Date.now().toString()
        + Math.random()
            .toString(36)
            .substring(2);

}


/* =========================================
   SHOW LOGIN
========================================= */

showLogin.addEventListener("click", function() {

    signupSection.classList.add("hidden");

    loginSection.classList.remove("hidden");

    signupMessage.textContent = "";

});


/* =========================================
   SHOW SIGNUP
========================================= */

showSignup.addEventListener("click", function() {

    loginSection.classList.add("hidden");

    signupSection.classList.remove("hidden");

    loginMessage.textContent = "";

});


/* =========================================
   PASSWORD TOGGLE
========================================= */

loginPasswordToggle.addEventListener(
    "click",
    function() {

        if (loginPassword.type === "password") {

            loginPassword.type = "text";

            loginPasswordToggle.textContent = "🙈";

        } else {

            loginPassword.type = "password";

            loginPasswordToggle.textContent = "👁️";

        }

    }
);


signupPasswordToggle.addEventListener(
    "click",
    function() {

        if (signupPassword.type === "password") {

            signupPassword.type = "text";

            signupPasswordToggle.textContent = "🙈";

        } else {

            signupPassword.type = "password";

            signupPasswordToggle.textContent = "👁️";

        }

    }
);


/* =========================================
   SIGN UP
========================================= */

signupForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("signupName")
                .value
                .trim();

        const email =
            document.getElementById("signupEmail")
                .value
                .trim()
                .toLowerCase();

        const phone =
            document.getElementById("signupPhone")
                .value
                .trim();

        const password =
            document.getElementById("signupPassword")
                .value;

        const confirmPassword =
            document.getElementById(
                "signupConfirmPassword"
            ).value;


        if (password.length < 6) {

            showMessage(
                signupMessage,
                "Password must contain at least 6 characters.",
                "error"
            );

            return;
        }


        if (password !== confirmPassword) {

            showMessage(
                signupMessage,
                "Passwords do not match.",
                "error"
            );

            return;
        }


        const users = getUsers();


        const existingUser =
            users.find(
                user => user.email === email
            );


        if (existingUser) {

            showMessage(
                signupMessage,
                "An account with this email already exists.",
                "error"
            );

            return;
        }


        const newUser = {

            id: generateId(),

            name,

            email,

            phone,

            password,

            createdAt:
                new Date().toISOString()

        };


        users.push(newUser);

        saveUsers(users);


        localStorage.setItem(
            "safeReachCurrentUser",
            JSON.stringify({
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone
            })
        );


        showMessage(
            signupMessage,
            "Account created successfully. Opening dashboard...",
            "success"
        );


        setTimeout(function() {

            window.location.href =
                "dashboard.html";

        }, 800);

    }
);


/* =========================================
   LOGIN
========================================= */

loginForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const loginValue =
            document.getElementById("loginEmail")
                .value
                .trim()
                .toLowerCase();

        const password =
            document.getElementById("loginPassword")
                .value;


        const users = getUsers();


        /*
         * DEMO ACCOUNT
         *
         * If there are no users, these credentials
         * can be used to test the interface.
         */

        const demoUser = {

            id: "demo-user",

            name: "Demo User",

            email: "demo@saferreach.com",

            phone: "9999999999",

            password: "123456"

        };


        let user =
            users.find(
                item =>
                    (
                        item.email === loginValue ||
                        item.phone === loginValue
                    ) &&
                    item.password === password
            );


        if (
            !user &&
            (
                loginValue === demoUser.email ||
                loginValue === demoUser.phone
            ) &&
            password === demoUser.password
        ) {

            user = demoUser;

        }


        if (!user) {

            showMessage(
                loginMessage,
                "Invalid login details.",
                "error"
            );

            return;
        }


        localStorage.setItem(
            "safeReachCurrentUser",
            JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone
            })
        );


        const remember =
            document.getElementById("rememberMe")
                .checked;


        if (remember) {

            localStorage.setItem(
                "safeReachRemember",
                "true"
            );

        }


        showMessage(
            loginMessage,
            "Login successful. Opening dashboard...",
            "success"
        );


        setTimeout(function() {

            window.location.href =
                "dashboard.html";

        }, 600);

    }
);


/* =========================================
   FORGOT PASSWORD
========================================= */

forgotPassword.addEventListener(
    "click",
    function() {

        forgotModal.classList.remove("hidden");

    }
);


closeForgotModal.addEventListener(
    "click",
    function() {

        forgotModal.classList.add("hidden");

    }
);


forgotModal.addEventListener(
    "click",
    function(event) {

        if (event.target === forgotModal) {

            forgotModal.classList.add("hidden");

        }

    }
);


resetPasswordButton.addEventListener(
    "click",
    function() {

        const email =
            resetEmail.value.trim();


        if (!email) {

            showMessage(
                resetMessage,
                "Please enter your email.",
                "error"
            );

            return;
        }


        showMessage(
            resetMessage,
            "Password reset request submitted in this demo.",
            "success"
        );

    }
);


/* =========================================
   AUTO REDIRECT
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const currentUser =
            localStorage.getItem(
                "safeReachCurrentUser"
            );


        /*
         * Only redirect if user is already logged in.
         * This prevents dashboard.html from being
         * accidentally treated as the login page.
         */

        if (
            currentUser &&
            window.location.pathname.endsWith(
                "index.html"
            )
        ) {

            // Uncomment if you want automatic login.
            // window.location.href = "dashboard.html";

        }

    }
);