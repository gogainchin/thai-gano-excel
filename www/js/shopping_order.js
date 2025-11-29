$(document).ready(function () {
    loadOrder();
});

function redirect_to_order(datetime)
{
    localStorage.setItem("order_detail_filter", datetime);
    window.location.href = "shopping_order_detail.html";
}

function copyLink(url)
{
    var textArea = document.createElement("textarea");
    textArea.style.position = 'fixed';
    textArea.style.opacity = 0;
    textArea.value = url;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    var successful = document.execCommand('copy');
    if(successful)
    {
        alert("Copied to clipboard. คัดลอกไปยังคลิปบอร์ดแล้ว.");
    }
    else
    {
        alert("Unable to copy to clipboard. ไม่สามารถคัดลอกไปยังคลิปบอร์ดได้.");
    }

    document.body.removeChild(textArea);
}

function loadOrder()
{
    var membercode = localStorage.getItem("MemberCode");

    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/loadOrder/"+membercode+"",
        // data: {category_id : category},
        success: function(result){
            var data = JSON.parse(result);
            if(data['resultStatus'] == "success")
            {
                //pending
                //completed
                var html = '';
                var html2 = '';
                for(var i=0; i < data['data'].length; i++)
                {
                    var json = JSON.parse(data['data'][i]['json']);
                    var cart = json['cart'];
                    var total = 0;
                    //calculate total amount
                    for(var c=0; c < cart.length; c++)
                    {
                        total += Number(cart[c]['unitdp']).toFixed(2) * parseInt(cart[c]['quantity']);
                    }

                    if(data['data'][i]['status'] == "A")
                    {
                        html += '<div class="card" style="margin-bottom:10px;">';
                        html +='  <div class="card-body">';
                        html +='      <div class="row">';                                             
                        html +='              <div class="col-12 col-md-6 mt-2 mt-md-0">';
                        html +=                '<b>#'+data['data'][i]['documentno']+'</b><hr>';   
                        html +='                  <p class="mb-0">';
                        html +='                      <strong>'+cart[0]['name']+'</strong>&nbsp;';
                        html +='                      <span class="color-orange-primary"><em>x'+cart[0]['quantity']+'</em></span>';
                        html +='                 </p>';
                        html +='                  <p class="mb-0">';
                        html +='                     <i style="color:#f6bb42;" class="bx bxs-crown bx-tada-hover"></i>';
                        html +='                      ฿'+Number(cart[0]['unitdp']) * parseInt(cart[0]['quantity'])+'</p>';
                        html +='                  <p class="mb-0"><i class="fa fa-calendar-check-o" aria-hidden="true"></i> &nbsp;'+new Date(data['data'][i]['datetime']).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })+'</p>';
                        html +='             </div>';
                        if(data['data'][i]['isCoachSales'] == "1")
                        {

                        }
                        else
                        {
                            if(data['data'][i]['tracking_number'] != "" && data['data'][i]['tracking_number'] != "NULL" && data['data'][i]['tracking_number'] != null)
                                {
                                    html += '<div>';
                                    html += '<div style="height:10px;"></div>';
                                    html += '<div>🚚 <span class="translatedText">Shipping Courier</span> : '+data['data'][i]['shipping_courier']+'</div>';
                                    html += '<div>📦 <span class="translatedText">Tracking Number</span> : '+data['data'][i]['tracking_number']+'</div>';
                                    html += '<div>🔗 <span class="translatedText">Tracking URL</span> : <a href="javascript:void(0)" onclick="copyLink(`'+data['data'][i]['tracking_url']+'`)">'+data['data'][i]['tracking_url']+'</a></div>';
                                    html += '</div>';
                                }
                                else
                                {
                                    html += '<div>';
                                    html += '<div style="height:10px;"></div>';
                                    html += '<div>🚚 <span class="translatedText">Shipping Courier</span> : <span class="translatedText">Pending</span></div>';
                                    html += '</div>';
                                }
                        }

                         html +='                                                                     <div class="col-12 col-md-4 mt-3 mt-md-0 text-md-end">';
                         html +='             <p class="mb-0" style="text-align: right;"><strong><span class="translatedText">Grand Total</span>:&nbsp;<span class="color-orange-primary"> ฿'+total+'</span></strong></p>';
                         html +='        </div>';
                          html +='     </div>';
                         html +='     <hr>';
                         html +='      <div class="row">';
                        html +='          <div class="col-6 fs-14">';
                        html +='              <p class="color-yellow-dark mb-0"><i style="color:green;" class="bx bx-check-shield"></i> &nbsp;<span class="translatedText">Payment Done</span>.</p> </div>';
                        html +='            <div class="col-6 fs-14 text-end">';
                        html +='            <a onclick="redirect_to_order(`'+data['data'][i]['datetime']+'`)">';
                        html +='                 <p style="color:#68a9f7" class="mb-0 color-highlight"><span class="translatedText">View Details</span><i class="bx bx-chevron-right"></i></p>';
                        html +='             </a>';
                        html +='            </div>';
                        html +='     </div>';
                        html +=' </div>';
                      html +='</div>';
                    }
                    else if(data['data'][i]['status'] == "P")
                    {
                        html2 += '<div class="card" style="margin-bottom:10px;">';
                        html2 +='  <div class="card-body">';
                        html2 +='      <div class="row">';                                          
                        html2 +='              <div class="col-12 col-md-6 mt-2 mt-md-0">';
                        html2 +=                '<b>#'+data['data'][i]['documentno']+'</b><hr>';   
                        html2 +='                  <p class="mb-0">';
                        html2 +='                      <strong>'+cart[0]['name']+'</strong>&nbsp;';
                        html2 +='                      <span class="color-orange-primary"><em>x'+cart[0]['quantity']+'</em></span>';
                         html2 +='                 </p>';
                        html2 +='                  <p class="mb-0">';
                         html2 +='                     <i style="color:#f6bb42;" class="bx bxs-crown bx-tada-hover"></i>';
                        html2 +='                      ฿'+Number(cart[0]['unitdp']) * parseInt(cart[0]['quantity'])+'                                                                    </p>';
                        html2 +='                  <p class="mb-0"><i class="fa fa-calendar-check-o" aria-hidden="true"></i> &nbsp;'+new Date(data['data'][i]['datetime']).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })+'</p>';
                         html2 +='             </div>';
                         html2 +='                                                                     <div class="col-12 col-md-4 mt-3 mt-md-0 text-md-end">';
                         html2 +='             <p class="mb-0" style="text-align: right;"><strong><span class="translatedText">Grand Total</span>:&nbsp;<span class="color-orange-primary"> ฿'+total+'</span></strong></p>';
                          html2 +='        </div>';
                         html2 +='     </div>';
                         html2 +='     <hr>';
                        html2 +='      <div class="row">';
                        if(data['data'][i]['bank_slip'] != "" && data['data'][i]['bank_slip'] != null)
                        {
                            html2 +='          <div class="col-6 fs-14">';
                            html2 +='              <p class="color-yellow-dark mb-0"><i style="color:orange;" class="bx bx-receipt"></i> &nbsp;<span class="translatedText">Pending for verification</span>.</p> </div>';
                        }
                        else
                        {
                            html2 +='          <div class="col-6 fs-14">';
                            html2 +='              <p class="color-yellow-dark mb-0"><i class="bx bx-loader-alt bx-spin"></i> &nbsp;<span class="translatedText">Pending for Payment</span>.</p> </div>';
                        }
                        html2 +=    '<div class="col-6 fs-14 text-end">';
                        html2 +='            <a onclick="redirect_to_order(`'+data['data'][i]['datetime']+'`)">';
                        if(data['data'][i]['bank_slip'] != "" && data['data'][i]['bank_slip'] != null)
                        {
                            html2 +='                 <p style="color:#68a9f7" class="mb-0 color-highlight"><span class="translatedText">View Bank Slip</span><i class="bx bx-chevron-right"></i></p>';
                        }
                        else
                        {
                            html2 +='                 <p style="color:#68a9f7" class="mb-0 color-highlight"><span class="translatedText">Upload Bank Slip</span><i class="bx bx-chevron-right"></i></p>';
                        }
                         html2 +='             </a>';
                         html2 +='         </div>';
                         html2 +='     </div>';
                         html2 +=' </div>';
                        html2 +='</div>';
                    }
                    else if(data['data'][i]['status'] == "R")
                    {
                        //reject
                        html2 += '<div class="card" style="margin-bottom:10px;">';
                        html2 +='  <div class="card-body">';
                        html2 +='      <div class="row">';                                             
                        html2 +='              <div class="col-12 col-md-6 mt-2 mt-md-0">';
                        html2 +=                '<b>#'+data['data'][i]['documentno']+'</b><hr>';   
                        html2 +='                  <p class="mb-0">';
                        html2 +='                      <strong>'+cart[0]['name']+'</strong>&nbsp;';
                        html2 +='                      <span class="color-orange-primary"><em>x'+cart[0]['quantity']+'</em></span>';
                         html2 +='                 </p>';
                        html2 +='                  <p class="mb-0">';
                         html2 +='                     <i style="color:#f6bb42;" class="bx bxs-crown bx-tada-hover"></i>';
                        html2 +='                      ฿'+Number(cart[0]['unitdp']) * parseInt(cart[0]['quantity'])+'                                                                    </p>';
                        html2 +='                  <p class="mb-0"><i class="fa fa-calendar-check-o" aria-hidden="true"></i> &nbsp;'+new Date(data['data'][i]['datetime']).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })+'</p>';
                         html2 +='             </div>';
                         html2 +='                                                                     <div class="col-12 col-md-4 mt-3 mt-md-0 text-md-end">';
                         html2 +='             <p class="mb-0" style="text-align: right;"><strong><span class="translatedText">Grand Total</span>:&nbsp;<span class="color-orange-primary"> ฿'+total+'</span></strong></p>';
                          html2 +='        </div>';
                         html2 +='     </div>';
                         html2 +='     <hr>';
                        html2 +='      <div class="row">';
                        html2 +='          <div class="col-6 fs-14">';
                        html2 +='              <p class="color-yellow-dark mb-0"><i style="color:red;" class="bx bx-error-alt"></i> &nbsp;<span class="translatedText">Rejected. Please upload the bank slip again.</span></p> </div>';
                        html2 +=    '<div class="col-6 fs-14 text-end">';
                        html2 +='            <a onclick="redirect_to_order(`'+data['data'][i]['datetime']+'`)">';
                         html2 +='                 <p style="color:#68a9f7" class="mb-0 color-highlight"><span class="translatedText">Upload Bank Slip</span><i class="bx bx-chevron-right"></i></p>';
                         html2 +='             </a>';
                         html2 +='         </div>';
                         html2 +='     </div>';
                         html2 +=' </div>';
                        html2 +='</div>';
                    }
                    else
                    {

                    }
                }
                if(html == "")
                {
                    html = '<span class="translatedText">No records found</span>';
                }
                if(html2 == "")
                {
                    html2 = '<span class="translatedText">No records found</span>';
                }
                document.getElementById('Pending').innerHTML = html2;
                document.getElementById('Completed').innerHTML = html;
                updateTranslatedText();
            }
            else
            {
                document.getElementById('Pending').innerHTML = '<span class="translatedText">No records found</span>';
                document.getElementById('Completed').innerHTML = '<span class="translatedText">No records found</span>';
                updateTranslatedText();
            }
        }

    });
}