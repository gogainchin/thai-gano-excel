 // Toggle password visibility
 document.addEventListener('click', function(event) {
    if (event.target.classList.contains('toggle-password')) {
        var targetId = event.target.getAttribute('data-target');
        var input = document.getElementById(targetId);
        if (input.type === 'password') {
            input.type = 'text';
            event.target.classList.remove('fa-eye-slash');
            event.target.classList.add('fa-eye');
        } else {
            input.type = 'password';
            event.target.classList.remove('fa-eye');
            event.target.classList.add('fa-eye-slash');
        }
    }
});

function validateNumberInput(inputElement) {
    // Remove non-numeric characters from the input
    inputElement.value = inputElement.value.replace(/\D/g, '');

    // Optional: Limit the length to 4 characters
    if (inputElement.value.length > 6) {
        inputElement.value = inputElement.value.slice(0, 4);
    }
}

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
    var newPassword = document.getElementById("password").value;
    var confirmPassword = document.getElementById("password2").value;

    if (newPassword === "" || confirmPassword === "") {
        // If any of the input fields is empty, do nothing
        return;
    }

    if (newPassword !== confirmPassword) {
        // If passwords don't match, show an error message or perform any desired action
        // alert("Passwords do not match. Please enter matching passwords.");
        navigator.notification.alert(
            'Passwords do not match. Please enter matching passwords รหัสผ่านไม่ตรงกัน. กรุณากรอกรหัสผ่านที่ตรงกัน.',  // message
            nothing,         // callback
            'Password Mismatch รหัสผ่านไม่ตรงกัน',            // title
            'Ok'                  // buttonName
        );
        return;
    }

    var link = "https://thailand.ganoclinic.com/api/updatePassword";
    $.ajax({
    type: "POST",
    url: link,
    data: {member_code : member_code,password: newPassword, confirmpassword : confirmPassword},
    success: function(result){

        var data = JSON.parse(result);
        if(data['status'] == "success")
        {
            // var data1 = data['message'];
            // for (var key in data1) 
            // {
            //     localStorage.setItem(key, data1[key]);
            // }
            localStorage.clear();
            // alert("Password updated successfully.");
            navigator.notification.alert(
                'Password updated successfully. Please relogin again. อัปเดตรหัสผ่านเรียบร้อยแล้ว กรุณาเข้าสู่ระบบใหม่อีกครั้ง',  // message
                redirect,         // callback
                'Password Updated อัปเดตรหัสผ่านแล้ว',            // title
                'Ok'                  // buttonName
            );

            // window.location.href = "index.html";

        }
        else
        {
            var data1 = data['message'];
            alert(data1);
        }
    }
    });
}
