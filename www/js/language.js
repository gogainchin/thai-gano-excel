document.addEventListener("DOMContentLoaded", function() {
    // check and redirect to other page
    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/redirectOther",
        success: function(result){
            var data = JSON.parse(result);
            console.log(data);  
            if (data.status === "success" && (data.message === "1" || data.message === "2")) {
                window.location.href = "webview.html";
                return false;
            }
        }
    });
});

$.ajax({
type: "GET",
url: "https://thailand.ganoclinic.com/api/getAppVersion",
success: function(result)
{
    var data = JSON.parse(result);
    if(data['status'] == "success")
    {
        var version = "42";
        if(data['message'] != version)
        {
            // alert("New app version detected. Kindly update the app. ตรวจพบเวอร์ชันแอปใหม่ กรุณาอัปเดตแอป.");

        }
        else
        {
            document.getElementById("version_update").innerHTML = "42.0.0";
        }
    }
    else
    {
        alert("Version error");
    }
}
});

//check coach status
if(localStorage.getItem("isCoach") == "1")
{
    document.getElementById("coach_shopping_li").style.display = "block";
    document.getElementById("coach_order_li").style.display = "block";
}
else
{
    document.getElementById("coach_shopping_li").style.display = "none";
    document.getElementById("coach_order_li").style.display = "none";
}

//filter profile picture for all page. Languege file included in all page
setProfilePic();

$.ajax({
    type: "GET",
    url: "https://thailand.ganoclinic.com/api/getMobileAppLanguage",
    success: function(data){
        var result = JSON.parse(data).data;
        var array = [];

        for(var i = 0; i < result.length; i++)
        {
            var obj = {
                label: result[i]['label'],
                en_translation : result[i]['en_translation'],
                thai_translation : result[i]['thai_translation']
            };
            array.push(obj);
        }
        localStorage.setItem("mobilelanguage", JSON.stringify(array));

    }
});

function setProfilePic()
{
    var membercode = localStorage.getItem("MemberCode");
    //change to call api to get profile picture
    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/getProfilePicture/"+membercode+"",
        success: function(data){
            var data = JSON.parse(data);
            if(data['status'] == "success")
            {
                var result = data['message'][0];
                var profilePicture = result['profilePicture'];
                if(profilePicture == "" || profilePicture == "NULL" || profilePicture == "null" || profilePicture == null)
                {
                    // profilePicture = "assets/img/avatars/public.png";
                    profilePicture = "https://thailand.ganoclinic.com/img/public.png";
                    // profilePicture = "assets/img/avatars/test.png";
                }
                document.getElementById('profilepicture1').src = profilePicture;
                document.getElementById('profilepicture2').src = profilePicture;
            }
            else
            {
                // alert("Server error. Please contact the admin");
                //redirect to login page
                window.location.href = "index.html";
            }
        }
    });
}
// Function to translate text based on language
function translate(word, language) {

    //call ajax and set to localstorage
    var data = JSON.parse(localStorage.getItem("mobilelanguage"));

    var englishTranslations2 = {};
    var thaiTranslations2 = {};

    data.forEach(item => {
        englishTranslations2[item.thai_translation] = item.en_translation;
        thaiTranslations2[item.en_translation] = item.thai_translation;
    });

    var englishTranslations = englishTranslations2;
    var thaiTranslations = thaiTranslations2;

    switch (language) {
        case 'en':
            return englishTranslations[word] || word; // Return English translation or original word
        case 'th':
            return thaiTranslations[word] || word; // Return Thai translation or original word
        default:
            return word; // Default to original word if language not supported
    }

}

// Function to get user's preferred language from localStorage
function getUserLanguage() {
    return localStorage.getItem('userLanguage') || 'th'; // Default to English if no preference set
}

// Function to set user's preferred language in localStorage and update button styles and translated text
function setUserLanguage(language) {
    localStorage.setItem('userLanguage', language);
    updateTranslatedText(); // Update displayed text after changing language
    updateButtonStyles(language === 'en' ? 'btn-en' : 'btn-th'); // Update button styles
}

// Function to update the translated text based on user's preferred language
function updateTranslatedText() {
    var elements = document.querySelectorAll('.translatedText');
    elements.forEach(element => {
        var key = element.textContent; // Assuming textContent is the key to translate
        var userLanguage = getUserLanguage();
        var translatedText = translate(key, userLanguage);
        element.textContent = translatedText;
        // console.log(translatedText);
    });
}

// Function to update button styles based on active language
function updateButtonStyles(activeButtonId) {
    const buttons = ['btn-en', 'btn-th'];

    buttons.forEach(buttonId => {
        const button = document.getElementById(buttonId);
        if (buttonId === activeButtonId) {
            button.style.backgroundColor = 'blue';
            button.style.color = 'white';
            button.style.border = '1px solid white';
        } else {
            button.style.backgroundColor = 'white';
            button.style.color = 'black';
            button.style.border = '1px solid black';
        }
    });
}

// Event listeners for language buttons
document.getElementById('btn-en').addEventListener('click', function () {
    setUserLanguage('en'); // Set language to English
});

document.getElementById('btn-th').addEventListener('click', function () {
    setUserLanguage('th'); // Set language to Thai
});

// Initialize button styles and translated text based on stored language preference
window.addEventListener('DOMContentLoaded', function () {
    const userLanguage = getUserLanguage();
    updateButtonStyles(userLanguage === 'en' ? 'btn-en' : 'btn-th');
    updateTranslatedText();
});

var elements = document.querySelectorAll('.menu-header');

// Iterate over the selected elements and set their display property to 'none'
elements.forEach(function(element) {
    element.style.display = 'none';
});

// //menu control code
// var today = new Date();

// var currentYear = today.getFullYear();
// var september15 = new Date(currentYear, 8, 15);

// if (today < september15 && localStorage.getItem("MemberCode") != "0000000") {

//     var product = document.querySelector('a[href="product.html"]');
//     var shopping_order = document.querySelector('a[href="shopping_order.html"]');
//     var refer = document.querySelector('a[href="refer.html"]');
    
//     product.closest('li').style.display = 'none';
//     shopping_order.closest('li').style.display = 'none';
//     refer.closest('li').style.display = 'none';
  
// }