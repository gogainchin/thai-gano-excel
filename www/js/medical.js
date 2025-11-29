
var membercode = localStorage.getItem("MemberCode");
var link = "https://thailand.ganoclinic.com/api/getMedical/"+membercode;
$.ajax({
type: "GET",
url: link,
success: function(result)
{
    console.log(JSON.parse(result));
    var data = JSON.parse(result);
    if(data['resultStatus'] == "success")
    {
        if(data['medical'] == "No records.")
        {
            document.getElementById('medical_record').innerHTML = '<span class="translatedText">No records found</span>';
        }
        else
        {
            document.getElementById('medical_record').innerHTML = data['medical']['content'];
        }

        if(data['prescription'] == "No records.")
        {
            document.getElementById('prescription').innerHTML = '<span class="translatedText">No records found</span>';
        }
        else
        {
            document.getElementById('prescription').innerHTML = data['prescription']['content'];
        }
    }
    else
    {

    }
}
});