

// Load case study as list
$.ajax({
    type: "GET",
    url: "https://thailand.ganoclinic.com/api/getCaseStudy",
    success: function(result){
        var data = JSON.parse(result);
        console.log(data);
        if(data['resultStatus'] == "success") {
            var data = data['data'];
            var html = '';
            for(var i=0; i < data.length; i++) {
                var id = data[i]['id']
                var title = data[i]['title'];
                var link = data[i]['link'];
                var date = data[i]['datetime'];

                html += '<p>'+id+'. <a onclick="openBrowser(`'+link+'`)" href="#">'+title+'</a></p>';
            }
            document.getElementById("case_study_list").innerHTML = html;
        } else {
            var html = '<p>No data available. ไม่มีข้อมูล</p>';
            document.getElementById("case_study_list").innerHTML = html;
        }
    }
});

function openBrowser(url)
{
    window.open(url, '_system');
    // cordova.InAppBrowser.open(url, '_system');
}