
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
        const userLanguage = getUserLanguage();
        updateButtonStyles(userLanguage === 'en' ? 'btn-en' : 'btn-th');
        updateTranslatedText();

    }
});

// setUserLanguage('th');

// Function to translate text based on language
function translate(word, language) {
    // English translations
    // console.log(word + "(" + language + ")");
    //call ajax and set to localstorage
    var data = JSON.parse(localStorage.getItem("mobilelanguage"));

    var englishTranslations2 = {};
    var thaiTranslations2 = {};
    // console.log(data);
    data.forEach(item => {
        // console.log(item);
        englishTranslations2[item.thai_translation] = item.en_translation;
        thaiTranslations2[item.en_translation] = item.thai_translation;
    });
    // console.log(thaiTranslations2);
    var englishTranslations = englishTranslations2;
    var thaiTranslations = thaiTranslations2;

    switch (language) {
        case 'en':
            return englishTranslations[word] || word; // Return English translation or original word
        case 'th':
            return thaiTranslations[word] || word; // Return Thai translation or original word
        default:
            return word; // Default to original word if language not supported
            // return thaiTranslations[word];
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
    // console.log("start");
    var elements = document.querySelectorAll('.translatedText');
    // console.log(elements);
    elements.forEach(element => {
        var key = element.textContent; // Assuming textContent is the key to translate
        var userLanguage = getUserLanguage();
        // console.log(userLanguage);
        var translatedText = translate(key, userLanguage);
        // console.log(translatedText);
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
// window.addEventListener('DOMContentLoaded', function () {
//     const userLanguage = getUserLanguage();
//     updateButtonStyles(userLanguage === 'en' ? 'btn-en' : 'btn-th');
//     updateTranslatedText();
// });
