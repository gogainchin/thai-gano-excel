// push year
var yearList = document.getElementById("year_list");
var currentYear = new Date().getFullYear();

// Loop to populate the dropdown with the last three years
for (var i = currentYear; i >= currentYear - 2; i--) {
    var listItem = document.createElement("li");
    var anchor = document.createElement("a");
    anchor.href = "javascript:void(0);";
    anchor.textContent = i.toString();
    anchor.className = "dropdown-item";
    anchor.addEventListener("click", function() {
        handleYearClick(this.textContent);
    });
    listItem.appendChild(anchor);
    yearList.appendChild(listItem);
}
handleYearClick(new Date().getFullYear());

function selectRelevantMonth() {
    var monthNames = [
        "January มกราคม", "February กุมภาพันธ์", "March มีนาคม", 
        "April เมษายน", "May พฤษภาคม", "June มิถุนายน", 
        "July กรกฎาคม", "August สิงหาคม", "September กันยายน", 
        "October ตุลาคม", "November พฤศจิกายน", "December ธันวาคม"
    ];

    var currentDate = new Date();
    var currentMonth = currentDate.getMonth(); // getMonth() returns 0-11
    var dayOfMonth = currentDate.getDate(); // getDate() returns 1-31

    // If the current day is before the 25th, select the previous month
    if (dayOfMonth < 25) {
        currentMonth--; // Move to the previous month

        // Handle the case where the current month is January (0)
        if (currentMonth < 0) {
            currentMonth = 11; // Set to December
        }
    }

    // Call the handleMonthClick function with the relevant month
    handleMonthClick(monthNames[currentMonth]);
}

selectRelevantMonth();

function handleYearClick(year)
{
    //set input value
    document.getElementById("bonus_year").value = year;

    //update dropdown text
    document.getElementById("selectYear").innerHTML = year;
}

function handleMonthClick(month)
{
    //set input value
    document.getElementById("bonus_month").value = month;

    //update dropdown text
    document.getElementById("selectMonth").innerHTML = month;
}

function monthNameToNumber(monthName) {
    const months = ["January มกราคม", "February กุมภาพันธ์", "March มีนาคม", "April เมษายน", "May พฤษภาคม", "June มิถุนายน", "July กรกฎาคม", "August สิงหาคม", "September กันยายน", "October ตุลาคม", "November พฤศจิกายน", "December ธันวาคม"];
    const monthIndex = months.findIndex((month) => month === monthName);

    // Add 1 to the index to get the month number (JavaScript months are 0-based)
    const monthNumber = monthIndex + 1;

    // Convert to a two-digit string
    return monthNumber.toString().padStart(2, '0');
}

function alertDismissed()
{

}

function loadAndRenderPDF(pdfURL) {

    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.worker.min.js';
    const container = document.getElementById('pdf-container');

    // Clear previous PDF pages
    container.innerHTML = ''; 

    pdfjsLib.getDocument(pdfURL).promise.then(function(pdfDoc) {
        // Loop through each page and render it
        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
            pdfDoc.getPage(pageNum).then(function(page) {
                const scale = 0.5; // Adjust this scale to fit your design
                const viewport = page.getViewport({ scale });

                // Create a new canvas for each page
                const canvas = document.createElement('canvas');
                canvas.className = 'pdf-page';
                canvas.height = viewport.height;
                canvas.width = viewport.width;

                // Append the canvas to the container
                container.appendChild(canvas);

                const ctx = canvas.getContext('2d');

                const renderContext = {
                    canvasContext: ctx,
                    viewport: viewport
                };

                // Render the page
                page.render(renderContext).promise.then(function() {
                    console.log(`Page ${pageNum} rendered`);
                });

                // Hide loading word after the first page is rendered
                if (pageNum === 1) {
                    document.getElementById("loadingword").style.display = "none";
                    document.getElementById("advise").style.display = "none";
                }
            });
        }
    }).catch(function(error) {
        console.error("Error loading PDF: ", error);
    });
}


function getBonus()
{
    var membercode = localStorage.getItem("MemberCode");
    var month = monthNameToNumber(document.getElementById("bonus_month").value);
    var year = document.getElementById("bonus_year").value;
    
    if(month == "" || year == "")
    {
        // alert("Please select month/year to view statement");
        navigator.notification.alert(
            'Please select month/year to view statement กรุณาเลือกเดือน/ปีเพื่อดูรายการเดินบัญชี!',  // message
            alertDismissed,         // callback
            'Missing month / year ขาดเดือน/ปี',            // title
            'Ok'                  // buttonName
        );
    }
    else
    {
        //append word
        document.getElementById("loadingword").style.display = "block";
        document.getElementById("advise").style.display = "block";

        // console.log("https://thailand.ganoclinic.com/api/getBonusSummary/"+membercode+"/"+month+"/"+year+"");
        var url = "https://thailand.ganoclinic.com/api/getBonusSummary/"+membercode+"/"+month+"/"+year+"";
        var url_advise = "https://thailand.ganoclinic.com/api/downloadBonus/"+membercode+"/"+month+"/"+year+"";
        var h = 'URL: <a href="javascript:void(0)">'+url_advise+'</a> <button onclick="onCopy(`'+url_advise+'`)" style="padding: 10px 20px;background-color: #4CAF50;color: white;border: none;border-radius: 5px;cursor: pointer;" id="copyButton">Copy สำเนา</button>';
        document.getElementById("url").innerHTML = h;
        // https://thailand.ganoclinic.com/api/getBonusSummary/'+membercode+'/'+month+'/'+year+'
        // var html = '<iframe id="pdfViewer" src="'+url+'" width="100%" height="500px"></iframe>';
        loadAndRenderPDF(url_advise);
        var html = '<object data="'+url+'" type="application/pdf" width="100%" height="700"></object>';
        // document.getElementById("pdf-render").innerHTML = html;

    }

}

function onCopy(url)
{
    var textArea = document.createElement("textarea");
    textArea.style.position = 'fixed';
    textArea.style.opacity = 0;
    textArea.value = url;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    var successful = document.execCommand('copy');
    if(successful)
    {
        alert("Copied to clipboard. คัดลอกไปยังคลิปบอร์ดแล้ว.");
    }
    else
    {
        alert("Unable to copy to clipboard. ไม่สามารถคัดลอกไปยังคลิปบอร์ดได้.");
    }

    document.body.removeChild(textArea);
}

function downloadBonus()
{
    var membercode = localStorage.getItem("MemberCode");
    var month = monthNameToNumber(document.getElementById("bonus_month").value);
    var year = document.getElementById("bonus_year").value;
    
    if(month == "" || year == "")
    {
        navigator.notification.alert(
            'Please select month/year to view statement กรุณาเลือกเดือน/ปีเพื่อดูรายการเดินบัญชี!',  // message
            alertDismissed,         // callback
            'Missing month / year ขาดเดือน/ปี',            // title
            'Ok'                  // buttonName
        );
    }
    else
    {
        console.log("https://thailand.ganoclinic.com/api/downloadBonus/"+membercode+"/"+month+"/"+year+"");
        var url = "https://thailand.ganoclinic.com/api/downloadBonus/"+membercode+"/"+month+"/"+year+"";
        // var ref = cordova.InAppBrowser.open(url, '_self');

        // window.open(url, '_system');
        
        navigator.notification.confirm(
            'Do you want to download it via browser คุณต้องการดาวน์โหลดผ่านเบราว์เซอร์หรือไม่ ?',
            function (buttonIndex) {
                // buttonIndex 1 corresponds to "Yes" on Android
                if (buttonIndex === 1) {
                    // Open the URL in the device's default web browser
                    window.open(url, '_system');
                    // cordova.InAppBrowser.open(url, '_system');
                }
            },
            'Confirmation',
            ['Yes ใช่', 'No เลขที่'] // Buttons to display in the dialog
        );


    }
}