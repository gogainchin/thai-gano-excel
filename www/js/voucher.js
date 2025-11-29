$(document).ready(function () {
    loadVoucher();
});

function loadVoucher()
{
    var membercode = localStorage.getItem("MemberCode");

    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/loadVoucher/"+membercode+"",
        // data: {category_id : category},
        success: function(result){
            var data = JSON.parse(result);
            console.log(data);
            if(data['resultStatus'] == "success")
            {
                var html = '';
                var html2 = '';
                var html3 = '';
                for(var i=0; i < data['data'].length; i++)
                {
                    var json = data['data'][i];

                    if(json['redeemdate'] != "" && json['redeemdate'] != "NULL" && json['redeemdate'] != null)
                    {
                        //redeemed
                        html2 += '<div class="card" style="margin-bottom:10px;">';
                        html2 +='  <div class="card-body">';
                        html2 +='      <div class="row">';                                             
                        html2 +='              <div class="col-12 col-md-6 mt-2 mt-md-0">';
                        html2 +=                '<b><i class="bx bxs-coupon"></i> '+json['voucher']+'</b><hr>';   
                        html2 +='                  <p class="mb-0">';
                        html2 +='                      <strong>'+json['MemberCode']+'</strong>&nbsp;';
                        html2 +='                 </p>';
                        html2 +='                  <p class="mb-0">';
                        html2 +='                     <i style="color:#f6bb42;" class="bx bxs-user-check"></i>';
                        html2 +='                      '+json['Name']+'</p>';
                        // html +='                  <p class="mb-0"><i class="fa fa-calendar-check-o" aria-hidden="true"></i> &nbsp;'+new Date(data['data'][i]['datetime']).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })+'</p>';
                        html2 +='             </div>';
                        html2 +='     </div>';
                        html2 +=' </div>';
                        html2 +='</div>';
                    }
                    else
                    {
                        //active
                        html += '<div class="card" style="margin-bottom:10px;">';
                        html +='  <div class="card-body">';
                        html +='      <div class="row">';                                             
                        html +='              <div class="col-12 col-md-6 mt-2 mt-md-0">';
                        html +=                '<b><i class="bx bxs-coupon"></i> '+json['voucher']+'</b><hr>';   
                        html +='                  <p class="mb-0">';
                        html +='                      <strong>'+json['MemberCode']+'</strong>&nbsp;';
                        html +='                 </p>';
                        html +='                  <p class="mb-0">';
                        html +='                     <i style="color:#f6bb42;" class="bx bxs-user-check"></i>';
                        html +='                      '+json['Name']+'</p>';
                        // html +='                  <p class="mb-0"><i class="fa fa-calendar-check-o" aria-hidden="true"></i> &nbsp;'+new Date(data['data'][i]['datetime']).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })+'</p>';
                        html +='             </div>';
                          html +='     </div>';
                         html +=' </div>';
                      html +='</div>';
                    }
                }

                for(var a=0; a < data['coupon'].length; a++)
                {
                    var json2 = data['coupon'][a];
                    var coupon = json2['RecordNo'];
                    var coupon_date = new Date(json2['Bonusdate']).toLocaleString('en-US', { month: 'short', year: 'numeric' });
                    if(coupon.length == 10)
                    {
                        coupon = "0"+coupon;
                    }
                    html3 += '<div class="card" style="margin-bottom:10px;">';
                    html3 +='  <div class="card-body">';
                    html3 +='      <div class="row">';                                             
                    html3 +='              <div class="col-12 col-md-6 mt-2 mt-md-0">';
                    html3 +=                '<b><i class="bx bxs-coupon"></i> '+coupon+'</b><hr>';   
                    html3 +='                  <p class="mb-0">';
                    html3 +='                      <strong>'+json2['Membercode']+'</strong>&nbsp;';
                    html3 +='                 </p>';
                    html3 +='                  <p class="mb-0">';
                    html3 +='                     <i style="color:#f6bb42;" class="bx bxs-pin"></i>';
                    html3 +='                      '+json2['Areacode']+'</p>';
                    html3 +='                     <i style="color:#f6bb42;" class="bx bxs-calendar"></i>';
                    html3 +='                      '+coupon_date+'</p>';
                    html3 +='             </div>';
                    html3 +='     </div>';
                    html3 +=' </div>';
                    html3 +='</div>';
                }

                if(html == "")
                {
                    html = '<span class="translatedText">No records found</span>';
                }
                if(html2 == "")
                {
                    html2 = '<span class="translatedText">No records found</span>';
                }
                if(html3 == "")
                {
                    html3 = '<span class="translatedText">No records found</span>';
                }
                document.getElementById('Active').innerHTML = html;
                document.getElementById('Expired').innerHTML = html2;
                document.getElementById('Coupon').innerHTML = html3;
                updateTranslatedText();
            }
            else
            {
                document.getElementById('Active').innerHTML = '<span class="translatedText">No records found</span>';
                document.getElementById('Expired').innerHTML = '<span class="translatedText">No records found</span>';
                updateTranslatedText();
            }
        }

    });
}