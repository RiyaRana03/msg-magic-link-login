
const form = document.getElementById("login-form");
const emailInput = document.getElementById("email-login");
const errorMsg = document.getElementById("error-message");

const state1 = document.querySelector(".state-1");
const state2 = document.querySelector(".state-2");

const emailDisplay = document.getElementById("email-check");
const inboxHeading = document.getElementById("check-inbox");

const fixBtn = document.getElementById("fix-btn");
const sendBtn = form.querySelector('button[type="submit"]');

const changeBtn = document.querySelector(".change-email");
const resendBtn = document.getElementById("resend-btn");

const gmailLink = document.getElementById("gmail-link");
const outlookLink = document.getElementById("outlook-link");
const yahooLink = document.getElementById("yahoo-link");

let fixedEmail = "";
let timer;
let sending = false;


// Common email spelling mistakes

const domainFixes = {
    "gmial.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gmal.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gmail.con": "gmail.com",
    "yahho.com": "yahoo.com",
    "yaho.com": "yahoo.com",
    "hotmial.com": "hotmail.com",
    "outlok.com": "outlook.com"
};


// Check email when user clicks Send

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (sending) {
        return;
    }

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check email format

    if (!emailPattern.test(email)) {

        errorMsg.textContent = "Please enter a valid email address.";

        return;
    }

    // Check email spelling

    const domain = email.split("@")[1].toLowerCase();

    const suggestion = domainFixes[domain];

    if (suggestion) {

        fixedEmail = email.split("@")[0] + "@" + suggestion;

        errorMsg.textContent = "Did you mean " + fixedEmail + "?";

        fixBtn.textContent = "Use " + fixedEmail;

        fixBtn.hidden = false;

        return;
    }

    // Clear old messages

    errorMsg.textContent = "";

    fixBtn.hidden = true;

    // Show sending message

    sending = true;

    sendBtn.disabled = true;

    sendBtn.textContent = "Sending...";

    // Simulate sending magic link

    setTimeout(function() {

        emailDisplay.textContent = email;

        state1.hidden = true;

        state2.hidden = false;

        inboxHeading.focus();

        // Show correct email provider

        gmailLink.hidden = true;
        outlookLink.hidden = true;
        yahooLink.hidden = true;

        if (domain === "gmail.com") {

            gmailLink.href = "https://mail.google.com";

            gmailLink.hidden = false;

        } else if (
            domain === "outlook.com" ||
            domain === "hotmail.com" ||
            domain === "live.com"
        ) {

            outlookLink.href = "https://outlook.live.com/mail";

            outlookLink.hidden = false;

        } else if (domain === "yahoo.com") {

            yahooLink.href = "https://mail.yahoo.com";

            yahooLink.hidden = false;

        }

        // Start resend timer

        startTimer();

        sendBtn.disabled = false;

        sendBtn.textContent = "Send magic link";

        sending = false;

    }, 1500);

});


// Correct email suggestion button

fixBtn.addEventListener("click", function() {

    emailInput.value = fixedEmail;

    errorMsg.textContent = "";

    fixBtn.hidden = true;

    emailInput.focus();

});


// Clear error when user starts typing

emailInput.addEventListener("input", function() {

    errorMsg.textContent = "";

    fixBtn.hidden = true;

});


// Change email button

changeBtn.addEventListener("click", function() {

    clearInterval(timer);

    state2.hidden = true;

    state1.hidden = false;

    emailInput.focus();

});


// Start 45-second resend timer

function startTimer() {

    let seconds = 45;

    resendBtn.disabled = true;

    resendBtn.textContent = "Resend in " + seconds + "s";

    clearInterval(timer);

    timer = setInterval(function() {

        seconds--;

        resendBtn.textContent = "Resend in " + seconds + "s";

        if (seconds <= 0) {

            clearInterval(timer);

            resendBtn.disabled = false;

            resendBtn.textContent = "Resend";

        }

    }, 1000);

}


// Resend magic link button

resendBtn.addEventListener("click", function() {

    alert("Magic link sent again!");

    startTimer();

});
