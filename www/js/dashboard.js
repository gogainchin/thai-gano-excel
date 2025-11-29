$(function() {

    //set up month list dropdown selection
    var all_months = get_month();
    // console.log(all_months);
    push_month("full_month_list", all_months);

    // get current month dashboard
    var membercode = localStorage.getItem("MemberCode");

    var currentDate = new Date();
    var currentMonth = currentDate.getMonth(); 
    var dayOfMonth = currentDate.getDate();

    // Check if the current day is before or after the 25th
    if (dayOfMonth < 25) {
        // If before the 25th, get the previous month
        currentMonth--; // Move to the previous month
    }
    // Handle the case where the current month is January (0)
    if (currentMonth < 0) {
        currentMonth = 11; // Set to December
    }
    var currentMonth = (currentMonth + 1).toString().padStart(2, '0');
    var currentYear = currentDate.getFullYear();


    var link = "https://thailand.ganoclinic.com/api/getDashboard/"+membercode+"/"+currentMonth+"/"+currentYear;
    $.ajax({
    type: "GET",
    url: link,
    success: function(result){
        var data = JSON.parse(result);
        //set current month
        var monthNames = [
            "January มกราคม", "February กุมภาพันธ์", "March มีนาคม", "April เมษายน", "May พฤษภาคม", "June มิถุนายน",
            "July กรกฎาคม", "August สิงหาคม", "September กันยายน", "October ตุลาคม", "November พฤศจิกายน", "December ธันวาคม"
        ];
        var currentDate = new Date();
        var dayOfMonth = currentDate.getDate();
        var currentMonth = currentDate.getMonth();
        if (dayOfMonth < 25) {
            // If before the 25th, get the previous month
            currentMonth--; // Move to the previous month
        }
        currentMonth = monthNames[currentMonth];
        var currentYear = currentDate.getFullYear();
        var formattedDate = `${currentMonth} ${currentYear}`;

        document.getElementById("ppv_monthyear").innerHTML = formattedDate;
        document.getElementById("pgpv_monthyear").innerHTML = formattedDate;
        document.getElementById("tgpv_monthyear").innerHTML = formattedDate;
        document.getElementById("agpv_monthyear").innerHTML = formattedDate;
        document.getElementById("current_month").innerHTML = formattedDate;

        if(data['status'] == "success")
        {
            var data1 = data['message'][0];

            console.log(data1);
            //set default all
            document.getElementById("ppv_amount").innerHTML = Number(data1['ppv']).toFixed(2);
            document.getElementById("pgpv_amount").innerHTML = Number(data1['pgpv']).toFixed(2);
            document.getElementById("tgpv_amount").innerHTML = Number(data1['tgpv']).toFixed(2);
            document.getElementById("agpv_amount").innerHTML = Number(data1['agpv']).toFixed(2);
        }
        else
        {
            // no data, all set to default 0
            document.getElementById("ppv_amount").innerHTML = "0.00";
            document.getElementById("pgpv_amount").innerHTML = "0.00";
            document.getElementById("tgpv_amount").innerHTML = "0.00";
            document.getElementById("agpv_amount").innerHTML = "0.00";

        }
    }
    });


    function get_month()
    {
        var monthName = new Array("January มกราคม", "February กุมภาพันธ์", "March มีนาคม", "April เมษายน", "May พฤษภาคม", "June มิถุนายน", "July กรกฎาคม", "August สิงหาคม", "September กันยายน", "October ตุลาคม", "November พฤศจิกายน", "December ธันวาคม");
        var array = []
        var d = new Date();
        d.setDate(1);
        for (i=0; i<=11; i++) {
            array[i] = monthName[d.getMonth()] + ' ' + d.getFullYear();
            d.setMonth(d.getMonth() - 1);
        }
        return array;


        // var monthName = new Array(
        //     "January มกราคม", "February กุมภาพันธ์", "March มีนาคม", 
        //     "April เมษายน", "May พฤษภาคม", "June มิถุนายน", 
        //     "July กรกฎาคม", "August สิงหาคม", "September กันยายน", 
        //     "October ตุลาคม", "November พฤศจิกายน", "December ธันวาคม"
        // );
        // var array = [];
        // var d = new Date();
        // var dayOfMonth = d.getDate(); // Get the current day of the month
    
        // // Check if the day is before the 25th
        // if (dayOfMonth < 25) {
        //     d.setMonth(d.getMonth() - 1); // Move to the previous month if before the 25th
        // }
    
        // for (i = 0; i <= 11; i++) {
        //     array[i] = monthName[d.getMonth()] + ' ' + d.getFullYear();
        //     d.setMonth(d.getMonth() - 1);
        // }
        
        // return array;
    }

    function push_month(div_id, full_month_list)
    {
        var name = "";
        if(div_id == "ppv_month_list")
        {
            name = "ppv";
        }
        else if(div_id == "pgpv_month_list")
        {
            name = "pgpv";
        }
        else if(div_id == "tgpv_month_list")
        {
            name = "tgpv";
        }
        else if(div_id == "agpv_month_list")
        {
            name = "agpv";
        }
        else
        {
            name = "all";
        }

        var html = "";
        //set up month list to div
        for(var i = 0; i< full_month_list.length; i++)
        {
            html += '<a class="dropdown-item" onclick="refresh_data(`'+name+'`, `'+full_month_list[i]+'`)" href="javascript:void(0);">'+full_month_list[i]+'</a>';
        }
        document.getElementById(div_id).innerHTML = html;
    }


    //check if member bank info setup properly
    var bank_name = localStorage.getItem("BankName");
    var bank_account = localStorage.getItem("BankNo");
    if(bank_name == "" || bank_name == null || bank_name == "NULL" || bank_name == "null" || bank_account == "" || bank_account == null || bank_account == "NULL" || bank_account == "null")
    {
        var text = "Profile info not complete. Fill in now ? ข้อมูลโปรไฟล์ไม่ครบถ้วน เติมตอนนี้เลย?";
        if (confirm(text) == true) 
        {
            window.location.href = "profile.html";

        } 
        else {
        }
    }else{}

});

function refresh_data(name, range)
{
    var membercode = localStorage.getItem("MemberCode");
    //set month
    document.getElementById("ppv_monthyear").innerHTML = range;
    document.getElementById("pgpv_monthyear").innerHTML = range;
    document.getElementById("tgpv_monthyear").innerHTML = range;
    document.getElementById("agpv_monthyear").innerHTML = range;
    document.getElementById("current_month").innerHTML = range;

    var monthNames = [
        "January มกราคม", "February กุมภาพันธ์", "March มีนาคม", "April เมษายน", "May พฤษภาคม", "June มิถุนายน",
        "July กรกฎาคม", "August สิงหาคม", "September กันยายน", "October ตุลาคม", "November พฤศจิกายน", "December ธันวาคม"
    ];

    var parts = range.split(' '); // Split the input into parts
    // console.log(JSON.stringify(parts));
    var month = monthNames.indexOf(parts[0]+" " + parts[1]) + 1; // Get month's numeric value
    var year = parseInt(parts[2]); // Parse the year as an integer

    var formattedMonth = month.toString().padStart(2, '0'); // Format month with leading zero

    var result = `${year}-${formattedMonth}-01`;

    var link = "https://thailand.ganoclinic.com/api/refreshData/"+membercode+"/"+name+"/"+result;
    $.ajax({
    type: "GET",
    url: link,
    success: function(result){
        var data = JSON.parse(result);
        if(data['status'] == "success")
        {
            // document.getElementById(name+ '_amount').innerHTML = Number(data['message']).toFixed(2);
            var data1 = data['message'];
            // console.log(data1);
            // //set default all
            document.getElementById("ppv_amount").innerHTML = Number(data1['ppv']).toFixed(2);
            document.getElementById("pgpv_amount").innerHTML = Number(data1['pgpv']).toFixed(2);
            document.getElementById("tgpv_amount").innerHTML = Number(data1['tgpv']).toFixed(2);
            document.getElementById("agpv_amount").innerHTML = Number(data1['agpv']).toFixed(2);
        }
        else
        {
            // no data, all set to default 0
            document.getElementById("ppv_amount").innerHTML = "0.00";
            document.getElementById("pgpv_amount").innerHTML = "0.00";
            document.getElementById("tgpv_amount").innerHTML = "0.00";
            document.getElementById("agpv_amount").innerHTML = "0.00";
        }
    }
    });

    

}