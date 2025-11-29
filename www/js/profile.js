
var member_name = localStorage.getItem("Name");
document.getElementById("name").value = member_name;

var member_code = localStorage.getItem("MemberCode");
document.getElementById("code").value = member_code;

var member_email = localStorage.getItem("Mail");
if(member_email == "null")
{
    member_email = "";
}
document.getElementById("email").value = member_email;

var member_mobile = localStorage.getItem("Mobile");
if(member_mobile == "null")
{
    member_mobile = "";
}
document.getElementById("phoneNumber").value = member_mobile;

var bankname = localStorage.getItem("BankName");
if(bankname == "null")
{
    bankname = "";
}
document.getElementById("bankname").value = bankname;

var bankaccount = localStorage.getItem("BankNo");
if(bankaccount == "null")
{
    bankaccount = "";
}
document.getElementById("bankaccount").value = bankaccount;


//get state
// var state_id = localStorage.getItem("StateID");
// var link = "https://thailand.ganoclinic.com/api/getState/"+state_id;
// $.ajax({
// type: "GET",
// url: link,
// success: function(result){
//     document.getElementById("state").value = result[0]['description'];
// }
// });


// var country_id = localStorage.getItem("CountryID");
// var country_name = {
//     2 : "Brunei",
//     3 : "Cambodia",
//     4 : "ISHAN",
//     5 : "Indonesia",
//     6 : "Laos",
//     7 : "MALAYSIA",
//     8 : "OTHER COUNTRIES",
//     9 : "THAILAND"
// };
// document.getElementById("country").value = country_name[country_id];

function redirect()
{
    window.location.href = "profile.html";
}
function submit_form()
{
    var member_code = localStorage.getItem("MemberCode");
    // get the 3 fields
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("phoneNumber").value;

    var bankname = document.getElementById("bankname").value;
    var bankaccount = document.getElementById("bankaccount").value;


    var link = "https://thailand.ganoclinic.com/api/updateDetails";
    $.ajax({
    type: "POST",
    url: link,
    data: {member_code : member_code,email:email, mobile : mobile, bankname : bankname, bankaccount : bankaccount},
    success: function(result){

        var data = JSON.parse(result);
        if(data['status'] == "success")
        {
            var data1 = data['message'];
            for (var key in data1) 
            {
                localStorage.setItem(key, data1[key]);
            }
            navigator.notification.alert(
                'Member details updated successfully อัปเดตรายละเอียดสมาชิกสำเร็จแล้ว !',  // message
                redirect,         // callback
                'Details updated รายละเอียดอัพเดทแล้ว',            // title
                'Ok'                  // buttonName
            );
            // alert("Member data updated successfully.");
            // window.location.href = "profile.html";

        }
        else
        {
            var data1 = data['message'];
            alert(data1);
        }
    }
    });
}