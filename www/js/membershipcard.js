
//read from localstroage

pumpInfo();
pumpPhoto();


function pumpInfo()
{
    var fullname = localStorage.getItem("Name");
    var membercode = localStorage.getItem("MemberCode");
    var sponsorid = localStorage.getItem("SponsorCode") ? localStorage.getItem("SponsorCode") : "-";
    var sponsorname = localStorage.getItem("SponsorName") ? localStorage.getItem("SponsorName") : "-";
    var joindate = new Date(localStorage.getItem("Datejoin")).toLocaleString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    document.getElementById('full_name').innerHTML = fullname;
    document.getElementById('membercode').innerHTML = membercode;
    document.getElementById('sponsorid').innerHTML = sponsorid;
    document.getElementById('sponsorname').innerHTML = sponsorname;
    document.getElementById('datejoin').innerHTML = joindate;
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
                console.log(profilePicture);
                if(profilePicture == "" || profilePicture == "NULL" || profilePicture == "null" || profilePicture == null)
                {
                    // profilePicture = "assets/img/avatars/public.png";
                    profilePicture = "https://thailand.ganoclinic.com/img/public.png";
                    // profilePicture = "assets/img/avatars/test.png";
                }
                document.getElementById('profilepicture').src = profilePicture;
            }
            else
            {
                alert("Server error. Please contact the admin");
            }
        }
    });
}