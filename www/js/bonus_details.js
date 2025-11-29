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
        var url = "https://thailand.ganoclinic.com/api/getBonusDetails/"+membercode+"/"+month+"/"+year+"";
        $.ajax({
            type: "GET",
            url: url,
            success: function(result){
                var data = JSON.parse(result);
                if(data['status'] == "success")
                {
                    var range = data['range'].replace(/^(\d{4})-(\d{2})-.*$/, "$2/$1");
                    var today = new Date().toLocaleDateString('en-GB');
                    var html = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1">
                    <title>Bonus Statement</title>
                    <style>
                        body {
                        margin: 0;
                        padding: 0;
                        font-family: 'Segoe UI', sans-serif;
                        font-size: 14px;
                        background-color: #f7f7f7;
                        color: #333;
                        }
                        .container {
                        width: 100%;
                        padding: 16px;
                        box-sizing: border-box;
                        background-color: #fff;
                        border: 1px solid #ddd;
                        border-radius: 8px;
                        margin: 16px auto;
                        box-shadow: 0 2px 6px rgba(0,0,0,0.05);
                        }
                        .header {
                        text-align: center;
                        margin-bottom: 20px;
                        }
                        .header h5 {
                        margin: 0;
                        font-size: 16px;
                        font-weight: 600;
                        }
                        .header p {
                        margin: 2px 0;
                        font-size: 13px;
                        }
                        .title {
                        font-weight: bold;
                        margin: 12px 0;
                        text-decoration: underline;
                        font-size: 14px;
                        }
                        .row-data {
                        margin-bottom: 8px;
                        line-height: 1.6;
                        word-break: break-word;
                        }
                        .label {
                        font-weight: bold;
                        display: inline-block;
                        width: 100px;
                        }
                        .bonus-table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 20px;
                        }
                        .bonus-table td {
                        padding: 6px 4px;
                        vertical-align: top;
                        }
                        .bonus-table td:last-child {
                        text-align: right;
                        }
                        .bonus-table .total {
                        font-weight: bold;
                        border-top: 1px solid #000;
                        border-bottom: 3px double #000;
                        }
                        .footer {
                        margin-top: 30px;
                        font-size: 12px;
                        text-align: center;
                        border-top: 1px solid #ccc;
                        padding-top: 10px;
                        }
                    </style>
                    </head>
                    <body>
                    <div class="container">

                        <div class="header">
                        <h5>`+data['result'][0]['title']+`</h5>
                        <p>`+data['result'][0]['address']+`</p>
                        <p>TEL NO: `+data['result'][0]['tel']+` &nbsp;&nbsp; FAX NO: `+data['result'][0]['fax']+`</p>
                        <div class="title">BONUS STATEMENT FOR MONTH (`+range+`)</div>
                        </div>

                        <div class="row-data"><span class="label">CODE:</span> `+data['result2'][0]['membercode']+`</div>
                        <div class="row-data"><span class="label">NAME:</span> `+data['result2'][0]['name']+`</div>
                        <div class="row-data"><span class="label">ADDRESS:</span> `+data['result2'][0]['Address1']+data['result2'][0]['Address2']+data['result2'][0]['Address3']+`</div>
                        <div class="row-data"><span class="label">VOUCHER:</span> `+data['result2'][0]['voucher']+`</div>
                        <div class="row-data"><span class="label">SPONSOR CODE:</span> `+data['result2'][0]['SponsorCode']+`</div>
                        <div class="row-data"><span class="label">AREA:</span> `+data['result2'][0]['Areacode']+`</div>
                        <div class="row-data"><span class="label">RANK(O/N):</span> `+data['result3'][0]['ORank']+"/"+data['result3'][0]['NRank']+`</div>
                        <div class="row-data"><span class="label">DATE:</span> `+today+`</div>

                        <table class="bonus-table">
                        <tr><td style="text-align: left;" colspan="2"><strong>Bonus Summary (รายละเอียดโบนัส)</strong></td></tr>
                        <tr><td>Group & Leadership Performance Bonus โบนัสกลุ่ม / โบนัสก้าวหน้า</td><td>`+(Number(data['result3'][0]['PimBns']) + Number(data['result3'][0]['PresBns'])).toFixed(2)+`</td></tr>
                        <tr><td>Leadership Development Bonus โบนัสผู้นำ</td><td>`+Number(data['result3'][0]['MajuBns']).toFixed(2)+`</td></tr>
                        <tr><td>Car / House Repayment Bonus กองทุนบ้าน/รถยนต์</td><td>`+Number(data['result3'][0]['CHFBns']).toFixed(2)+`</td></tr>
                        <tr><td>Profit Share กำไรเงินปันผลทั่วประเทศ</td><td>`+(Number(data['result3'][0]['Profit01']) + Number(data['result3'][0]['Profit02']) + Number(data['result3'][0]['Profit03'])).toFixed(2)+`</td></tr>
                        <tr><td>Diamond Director Performance Bonus โบนัสการจัดการองค์กร DD6%</td><td>`+Number(data['result3'][0]['DDPBonus']).toFixed(2)+`</td></tr>
                        <tr><td>Diamond Director Bonus กำไรโบนัสผลDD</td><td>`+Number(data['result3'][0]['DDBBns']).toFixed(2)+`</td></tr>
                        <tr class="total"><td>Total Bonus For The Month (Baht) โบนัสรวม</td><td>`+Number(data['result3'][0]['TotalBonus']).toFixed(2)+`</td></tr>
                        </table>

                        <div class="footer">
                        </div>

                    </div>
                    </body>
                    </html>

                    `;

                    document.getElementById("result").innerHTML = html;


                }
                else
                {
                    //do nothing
                    document.getElementById("result").innerHTML = "Statement not ready to view. คำชี้แจงไม่พร้อมที่จะดู.";
                }

            }
        });

    }

}