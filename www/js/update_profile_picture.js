
//load current first
pumpPhoto();
// pumpUploader();

document.getElementById('uploadButton').addEventListener('click', function() {
    var membercode = localStorage.getItem("MemberCode");
    var url = "https://thailand.ganoclinic.com/upload_profile.php?membercode="+membercode+"";
    window.open(url, '_system');
    // cordova.InAppBrowser.open(url, '_system');

});

var membercode = localStorage.getItem("MemberCode");
var url = "<a href=javascript:void(0)>https://thailand.ganoclinic.com/upload_profile.php?membercode="+membercode+"</a>";
var html = '<p>If the above button not working, please paste below url to your browser to upload profile picture หากปุ่มด้านบนไม่ทำงาน โปรดวาง URL ด้านล่างลงในเบราว์เซอร์ของคุณเพื่ออัปโหลดภาพโปรไฟล์</p>';
html += url;
document.getElementById("des").innerHTML = html;

function pumpUploader() {
    var img = '';
    img += '<div class="uploader" style="border: 2px dashed #ccc; padding: 20px;text-align: center;">';
    
    // Update input type file to only allow choosing from the library by adding the capture attribute
    img += '<input type="file" id="fileInput" accept="image/*" capture="filesystem">';
    
    img += '<div id="preview"></div>';
    img += '</div>';
    document.getElementById("image_upload").innerHTML = img;

    document.getElementById('fileInput').addEventListener('change', function(event) {
        let file = event.target.files[0];
        if (file) {
            let reader = new FileReader();
            reader.onload = function(e) {
                let img = document.createElement('img');
                img.src = e.target.result;
                img.style.width = "150px";
                img.style.height = "150px";
                document.getElementById('preview').innerHTML = '';
                document.getElementById('preview').appendChild(img);
                document.getElementById('uploadButton').style.display = 'inline-block';
            }
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('uploadButton').addEventListener('click', function() {
        let fileInput = document.getElementById('fileInput');
        let file = fileInput.files[0];
        if (file) {
            let formData = new FormData();
            formData.append('image', file);
            formData.append('membercode', localStorage.getItem("MemberCode"));

            fetch('https://thailand.ganoclinic.com/api/uploadProfilePicture', {
                method: 'POST',
                body: formData,
            })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
                alert('Profile picture uploaded. อัพโหลดรูปโปรไฟล์แล้ว');
                localStorage.setItem("profilePicture",data['path']);
                window.location.href = "dashboard.html";
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Profile picture upload failed.');
                window.location.href = "dashboard.html";
            });
        }
    });
}

//for android
function pumpUploader1()
{
    var img = '';
        img += '<div class="uploader" style="border: 2px dashed #ccc; padding: 20px;text-align: center;">';
        img += '<input type="file" id="fileInput" accept="image/*">';
        img += '<div id="preview"></div>';
        img += '</div>';
        document.getElementById("image_upload").innerHTML = img;
        document.getElementById('fileInput').addEventListener('change', function(event) {
            let file = event.target.files[0];
            if (file) {
                let reader = new FileReader();
                reader.onload = function(e) {
                    let img = document.createElement('img');
                    img.src = e.target.result;
                    img.style.width = "150px";
                    img.style.height = "150px";
                    document.getElementById('preview').innerHTML = '';
                    document.getElementById('preview').appendChild(img);
                    document.getElementById('uploadButton').style.display = 'inline-block';
                }
                reader.readAsDataURL(file);
            }
        });
        
        document.getElementById('uploadButton').addEventListener('click', function() {
            let fileInput = document.getElementById('fileInput');
            let file = fileInput.files[0];
            if (file) {
                let formData = new FormData();
                formData.append('image', file);
                formData.append('membercode', localStorage.getItem("MemberCode"));
        
                fetch('https://thailand.ganoclinic.com/api/uploadProfilePicture', {
                    method: 'POST',
                    body: formData,
                    // mode: 'no-cors'
                })
                .then(response => response.json())
                .then(data => {
                    console.log('Success:', data);
                    alert('Profile picture uploaded. อัพโหลดรูปโปรไฟล์แล้ว');
                    localStorage.setItem("profilePicture",data['path']);
                    window.location.href = "dashboard.html";
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Profile picture upload failed.');
                    window.location.href = "dashboard.html";
                });
            }
        });
    
}

function pumpPhoto()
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
                document.getElementById('current_photo').src = profilePicture;
            }
            else
            {
                alert("Server error. Please contact the admin");
            }
        }
    });
}