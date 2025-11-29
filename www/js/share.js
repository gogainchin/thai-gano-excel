// If Font Awesome not included to project, we create related link tag inside of <head></head> elements. 
document.fonts.ready.then(function() {
  if (document.fonts.check('1em "FontAwesome"') != true) {
    $('head').append('<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.5.0/css/font-awesome.min.css">');
  }
});

var playstorelink = "https://play.google.com/store/apps/details?id=com.thaiganoexcel.android";
var appstorelink = "https://apps.apple.com/us/app/thailand-gano-excel/id6472633035";

var html = '<a class="social" target="_blank" href="whatsapp://send?text=🔥🔥🔥 *Download Thai Gano Excel App ดาวน์โหลดแอพ Thai Gano Excel* 🔥🔥🔥 %0AGet Latest Info By Downloading Thai Gano Excel App รับข้อมูลล่าสุดโดยดาวน์โหลดแอป Thai Gano Excel !%0A%0A *Playstore แอนดรอยด์เพลย์สโตร์*: '+encodeURIComponent(playstorelink)+'%0A%0A *AppStore แอพสโตร์* : '+encodeURIComponent(appstorelink)+'"><i class="fa fa-whatsapp" style="font-size: xx-large;" aria-hidden="true"></i></a>';
document.getElementById("whatsapp_share").innerHTML = html;

function trigger(platform)
{
    if(platform == "appstore")
    {
        document.getElementById("qrcode").innerHTML = "<img style='width:60%; height:60%;' src='https://thailand.ganoclinic.com/APP/img/appstore.jpg'></img>";
    }
    else if(platform == "playstore")
    {
        document.getElementById("qrcode").innerHTML = "<img style='width:60%; height:60%;' src='https://thailand.ganoclinic.com/APP/img/playstore.jpg'></img>";
    }
}