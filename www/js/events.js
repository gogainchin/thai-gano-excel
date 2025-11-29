// Load event as list
$.ajax({
    type: "GET",
    url: "https://thailand.ganoclinic.com/api/getEventsList",
    success: function(result){
        var data = JSON.parse(result);
        console.log(data);
        if(data['resultStatus'] == "success") {
            var data = data['data'];
            var html = '';
            var loop = 0;
            for(var i=0; i < data.length; i++) {
                loop++;
                var id = data[i]['id']
                var title = data[i]['title'];
                var link = data[i]['link'];
                var date = data[i]['datetime'];

                html += '<p>'+loop+'. <a onclick="openBrowser(`'+link+'`)" href="#">'+title+'</a></p>';
            }
            document.getElementById("events_list").innerHTML = html;
        } else {
            var html = '<p>No data available. ไม่มีข้อมูล</p>';
            document.getElementById("events_list").innerHTML = html;
        }
    }
});