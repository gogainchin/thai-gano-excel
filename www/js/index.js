
$(document).ready(function () {
    document.addEventListener('deviceready', onDeviceReady, false);
});
// document.addEventListener('deviceready', onDeviceReady, false);

// document.addEventListener("online", function () {
//     alert("You are back online!");
// }, false);

function onDeviceReady() {
    // Cordova is now initialized. Have fun!
    console.log('Running cordova-' + cordova.platformId + '@' + cordova.version);
    document.getElementById('deviceready').classList.add('ready');
    window.open = cordova.InAppBrowser.open;
}
