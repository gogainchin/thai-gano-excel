// push year
var yearList = document.getElementById("year_list");
var currentYear = new Date().getFullYear();

// Loop to populate the dropdown with the last three years
for (var i = currentYear; i >= currentYear - 4; i--) {
    var listItem = document.createElement("li");
    var anchor = document.createElement("a");
    anchor.href = "javascript:void(0);";
    anchor.textContent = i.toString();
    anchor.className = "dropdown-item";
    anchor.addEventListener("click", function() {
        handleYearClick(this.textContent);
    });
    listItem.appendChild(anchor);
    yearList.appendChild(listItem);
}

refresh();

function handleYearClick(year)
{
    //set input value
    // document.getElementById("bonus_year").value = year;

    //update dropdown text
    document.getElementById("selectYear").innerHTML = year;
    refresh(year);
}

function refresh(year = '0')
{
    // Load news as list
    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/getNewsList/"+year+"",
        success: function(result){
            var data = JSON.parse(result);
            console.log(data);
            if(data['resultStatus'] == "success") {
                var data = data['data'];
                var html = '';
                for(var i=0; i < data.length; i++) {
                    // Str replace all src for img, but keep the video/iframe
                    var billboard = data[i]['billboard'];
                    var regex = /(<img[^>]*src=")([^"]*)"/gi;

                    // Replace src attributes within img tags with new base URL
                    billboard = billboard.replace(regex, function(match, prefix, src) {
                        // Construct new src URL with the desired base URL
                        var newSrc = prefix + 'https://thailand.ganoclinic.com/' + src + '"';
                        return newSrc;
                    });

                    billboard = billboard.replace('src="//', 'src="https://');

                    var regex = /<img[^>]*src="([^"]*)"/i;
                    // Match the first img src attribute
                    var match = billboard.match(regex);
                    var firstImgSrc = match && match.length > 1 ? match[1] : '';
                    var title = data[i]['Title'];
                    var date = new Date(data[i]['DateCreate']).toLocaleDateString('en-GB').replace(/\//g, ' / ');
                    console.log(billboard);
                    html += '<div onclick="openModal(\'' + encodeURIComponent(billboard) + '\', \'' + encodeURIComponent(title) + '\');" style="height: 150px; margin: 5px;border: 1px solid #cfbdbd; position: relative;">';
                    if(firstImgSrc) {
                        html += '<img style="width: 100%; height: 100%; object-fit: cover;" src="' + firstImgSrc + '"></img>';
                        html += '<div style="position: absolute;top: 50%;left: 50%;transform: translate(-50%, -50%);text-align: center;width: 100%;background-color: rgb(0 0 0 / 57%);color: #fff;margin: 0;padding: 10px;border-radius: 15px;">';
                        html += '<h5 style="font-weight: bold;font-style: italic;color: #fff; margin: 0; padding: 10px; border-radius: 5px;">' + title + '</h5>';
                        html += '<h7 style="color: #fff; margin: 0; padding: 10px; border-radius: 5px;">' + date + '</h7>';
                        html += '</div>';
                    } else {
                        html += '<div style="position: absolute;top: 50%;left: 50%;transform: translate(-50%, -50%);text-align: center;width: 100%;background-color: rgb(0 0 0 / 57%);color: #fff;margin: 0;padding: 10px;border-radius: 15px;">';
                        html += '<h5 style="font-weight: bold;font-style: italic;color: #fff; margin: 0; padding: 10px; border-radius: 5px;">' + title + '</h5>';
                        html += '<h7 style="color: #fff; margin: 0; padding: 10px; border-radius: 5px;">' + date + '</h7>';
                        html += '</div>';
                    }
                    html += '</div>';
                }
                document.getElementById("news_list").innerHTML = html;
            } else {
                var html = '<p>No data available. ไม่มีข้อมูล</p>';
                document.getElementById("news_list").innerHTML = html;
            }
        }
    });
}

function openBrowser(url)
{
    cordova.InAppBrowser.open(url, '_system');
}
function openModal(content, title) {

    var tempDiv = document.createElement('div');
    tempDiv.innerHTML = decodeURIComponent(content);

    // Find all img tag and change width to 100%
    let imgs = tempDiv.querySelectorAll('img');
    imgs.forEach(img => {
        img.style.width = '100%';
    });

    var updatedHtmlString = tempDiv.innerHTML;

    var decontent = updatedHtmlString;
    var detitle = decodeURIComponent(title);
    
    var modalBody = document.querySelector('.modal-body');
    modalBody.innerHTML = decontent;
    
    // Update modal title
    var modalTitle = document.querySelector('.modal-title');
    modalTitle.innerHTML = detitle;
    
    // Show the modal
    $('#myModal').modal('show');
}

function closeModal() {
    $('#myModal').modal('hide');
}