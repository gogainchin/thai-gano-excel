var membercode = localStorage.getItem("MemberCode");
var rank = localStorage.getItem("RankLevel");
if(membercode && membercode != "")
{
    // set up all name and details

    document.getElementById("member_name").innerHTML = localStorage.getItem("Name");
    // set rank
    if(rank == "90")
    {
        document.getElementById("member_rank").innerHTML = "PRESIDENT DIAMOND DIRECTOR";
    }
    else if(rank == "80")
    {
        document.getElementById("member_rank").innerHTML = "D.DIAMOND DIRECTOR";
    }
    else if(rank == "70")
    {
        document.getElementById("member_rank").innerHTML = "G.DIAMOND DIRECTOR";
    }
    else if(rank == "60")
    {
        document.getElementById("member_rank").innerHTML = "S.DIAMOND DIRECTOR";
    }
    else if(rank == "50")
    {
        document.getElementById("member_rank").innerHTML = "DIAMOND DIRECTOR";
    }
    else if(rank == "40")
    {
        document.getElementById("member_rank").innerHTML = "EMERALD DIRECTOR";
    }
    else if(rank == "30")
    {
        document.getElementById("member_rank").innerHTML = "RUBY DIRECTOR";
    }
    else if(rank == "20")
    {
        document.getElementById("member_rank").innerHTML = "DIRECTOR";
    }
    else
    {
        document.getElementById("member_rank").innerHTML = "DISTRIBUTOR";
    }
    

}

function getCurrentThailandDateTime() {
    const timeZone = 'Asia/Bangkok';

    // Get the current date and time in the Thailand timezone
    const now = new Date();
    const thailandTime = new Date(now.toLocaleString('en-US', { timeZone }));

    const year = thailandTime.getFullYear();
    const month = (thailandTime.getMonth() + 1).toString().padStart(2, '0');
    const day = thailandTime.getDate().toString().padStart(2, '0');
    const hour = thailandTime.getHours();
    const minute = thailandTime.getMinutes();
    const second = thailandTime.getSeconds().toString().padStart(2, '0');

    const meridiem = hour >= 12 ? 'P.M.' : 'A.M.';
    const formattedDateTime = `${day}/${month}/${year} ${hour}:${minute}:${second} ${meridiem}`;

    return formattedDateTime;
  }
  
  function updateDateTime() {
    const dateTimeElement = document.getElementById('timeframe');
    dateTimeElement.textContent = getCurrentThailandDateTime();
  }
  // Initial update
  updateDateTime();
  // Update every second
  setInterval(updateDateTime, 1000);


function logout()
{
    // clear all lstorage and redirect to login page
    localStorage.clear();
    window.location.href = "index.html";
}