var shipping_address1 = localStorage.getItem("shipping_address1");
document.getElementById("shipping_address1").value = shipping_address1;

var shipping_address2 = localStorage.getItem("shipping_address2");
document.getElementById("shipping_address2").value = shipping_address2;

function nothing()
{

}
function redirect()
{
    window.location.href = "index.html";
}
function submitForm() 
{
    var member_code = localStorage.getItem("MemberCode");
    var shipping_address1 = document.getElementById("shipping_address1").value;
    var shipping_address2 = document.getElementById("shipping_address2").value;

    if (shipping_address1 === "") {
        alert("Shipping Address 1 cannot be empty. ที่อยู่สำหรับจัดส่ง 1 ไม่สามารถเว้นว่างได้");
        // If any of the input fields is empty, do nothing
        return;
    }

    var link = "https://thailand.ganoclinic.com/api/updateShippingAddress";
    $.ajax({
    type: "POST",
    url: link,
    data: {member_code : member_code,shipping_address1: shipping_address1, shipping_address2 : shipping_address2},
    success: function(result){

        var data = JSON.parse(result);
        if(data['status'] == "success")
        {
            console.log(result);
            var shipping_address1 = '';
            var shipping_address2 = '';
            if(data['message']['shipping_address1'] == "" || data['message']['shipping_address1'] == null || data['message']['shipping_address1'] == "NULL")
            {
                shipping_address1 = "";
            }
            else
            {
                shipping_address1 = data['message']['shipping_address1'];
            }
            if(data['message']['shipping_address2'] == "" || data['message']['shipping_address2'] == null || data['message']['shipping_address2'] == "NULL")
            {
                shipping_address2 = "";
            }
            else
            {
                shipping_address2 = data['message']['shipping_address2'];
            }
            localStorage.setItem("shipping_address1", shipping_address1);
            localStorage.setItem("shipping_address2", shipping_address2);
            alert("Shipping address updated. อัปเดตที่อยู่จัดส่งแล้ว");
            location.reload();
        }
        else
        {
            var data1 = data['message'];
            alert(data1);
        }
    }
    });
}