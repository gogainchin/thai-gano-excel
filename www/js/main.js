document.addEventListener("online", onOnline, false);

function onOnline() {
    // Handle the online event
    // alert("Online now");
}

document.addEventListener("offline", onOffline, false);

function onOffline() {
    // Handle the offline event
    navigator.notification.alert(
        'No Internet detected. Please make sure you are connected before using!',  // message
        alertDismissed,         // callback
        'Internet Connection Required',            // title
        'Ok'                  // buttonName
    );
}