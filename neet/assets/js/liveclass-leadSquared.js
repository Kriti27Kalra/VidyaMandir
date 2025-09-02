var USE_STAGING = false;
var SURL = "https://marketplace.vidyamandir.com/api/status/success?source=web";
var FURL = "https://marketplace.vidyamandir.com/api/status/failure?source=web&cb=";
var CURL = "https://marketplace.vidyamandir.com/api/status/cancel?source=web&cb=";
let API_MARKET_PLACE = "https://marketplace.vidyamandir.com";
let API_BL = "https://bl.vidyamandir.com";
let APP_URL = "https://app.vidyamandir.com";
let API_WP = "https://registrations.vidyamandir.com/wp-json/vmc/v1";
let LARAVEL_API = "https://vmcportal.vidyamandir.com";
var countryCode = "IN";

/* Ready state */
/*
Value   State               Description
0       UNSENT              Client has been created. open() not called yet.
1       OPENED              open() has been called.
2       HEADERS_RECEIVED    send() has been called, and headers and status are available.
3       LOADING             Downloading; responseText holds partial data.
4       DONE                The operation is complete.
*/
/* API - HTTP - XML HTTP Request */


getMarketPlaceRegionsForCountry();


function getMarketPlaceRegionsForCountry() {
    
    var apiName = "/rest/V1/directory/countries/" + countryCode;
    var headers = {
      "Content-Type": "application/json",
      SupportedApiVersion: "1",
    };
    callMarketPlaceApi(
      "GET",
      apiName,
      getMarketPlaceRegionsForCountrySuccess,
      headers
    );
  }

  

  function callMarketPlaceApi(
    requestType,
    apiName,
    callback,
    headers,
    payload = null
  ) {
    
    var url = API_MARKET_PLACE + apiName;
    callApiForValues(requestType, url, callback, headers, payload);
  }



  
  function getMarketPlaceRegionsForCountrySuccess(responseText) {
   
    var response = JSON.parse(responseText);
    if (response.error) {
      alert(response.error.errorMessage);
      return;
    }

    setTimeout( function ()
     {
    
    select1 = document.getElementById("select_region_state");
    for (var key in response.available_regions) 
    {
      var opt = document.createElement("option");
      opt.value = response.available_regions[key].name;
      opt.innerHTML = response.available_regions[key].name;
      
      select1.appendChild(opt);
  
      // console.log(response.available_regions[key].name);
    } 
  }, 1250);

  setTimeout( function ()
  {
 select = document.getElementById("select_region1");
 
 for (var key in response.available_regions) 
 {
   var opt = document.createElement("option");
   opt.value = response.available_regions[key].name;
   opt.innerHTML = response.available_regions[key].name;
   select.appendChild(opt);
   

   // console.log(response.available_regions[key].name);
 } 
}, 1250);

  

  }




var requestInProcessing = 0;
// function showLoader() {
// 	if (requestInProcessing <= 0) {
// 		return;
// 	}
// 	document.getElementById("processing_overlay").hidden = false;
// }

function initDownload(type) {

  document.getElementById('downloadResourceType').value = type;
  $('#download-resource').modal('show');
}

$('#downloadResourceForm').on('submit', function(e) {
  e.preventDefault();
  downloadResource();
});



$("#thanks-btn").click(function() {
  $("#form, #thanks").toggle();
});

function downloadResource() {
  $('.error').hide();
  $.ajax({
      type: 'post',
      headers: {
          'Accept': 'application/json',
      },
      url: LARAVEL_API + '/api/student-resources',
      data: {
          type: document.getElementById('downloadResourceType').value,
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          phone: document.getElementById('phone').value,
          class: document.getElementById('class').value,
          city: document.getElementById('select_city_state').value,
      },
      success: function(response) {
          console.log(response);
          if (response.status == 'ok') {
              $('#downloadResourceForm').trigger('reset');
              window.location = response.data.link;
              $('#form, #thanks').toggle();
          }
      },
      error: function(response) {
          for (var property in response.responseJSON.errors) {
              $('#' + property).parent().find('.error')
                  .text(response.responseJSON.errors[property][0])
                  .show();
          }
      }
  });
}

function hideLoader() {
    if (requestInProcessing > 0) {
        return;
    }
    //document.getElementById("processing_overlay").hidden = true;
}




function callApiForLead(requestType, apiUrl, prdUrl, headers, payload = null) {
    requestInProcessing++;
    // showLoader();
    let xhttp = new XMLHttpRequest();
    xhttp.open(requestType, apiUrl, true);
    xhttp.onreadystatechange = function() {
        if (this.readyState === 4) {
            requestInProcessing--;
            // hideLoader();
            if (this.status === 200) {
                var apiResponse = JSON.parse(this.response);
                // console.log(apiResponse)
                if (apiResponse.response == null) {
                    console.log(apiResponse.error)
                    alert(apiResponse.error.errorMessage);

                } else if (apiResponse.response.status == "Success") {
                    console.log("Success.");
                    window.location = prdUrl;
                    document.getElementById("sho_msg" + i).innerHTML = "Data save ....";
                } else {

                    console.log("Some error occured in leadsquared api ", apiUrl);

                }

            } else if (this.status === 0) {
                console.log("The computer appears to be offline.");
            } else {
                console.log(apiUrl);
                console.log(this.status);
                var apiResponse = JSON.parse(this.response);
                console.log(apiResponse);
                console.log("Some error occured in api ", apiUrl);
            }
        }
    };
    for (let key in headers) {
        xhttp.setRequestHeader(key, headers[key]);
    }
    xhttp.send(payload);
}

function updateCitiesOptions(cityListJSON) {
    cityListArr = JSON.parse(cityListJSON);
    var elCity = document.getElementById("select_city1");
    while (elCity.options.length > 0) {
      elCity.remove(0);
    }
  
    //console.log(selectedRegion);
    for (i = 0; i < cityListArr.length; i++) {
      var course = cityListArr[i];
      var option = document.createElement("option");
      option.value = course.value;
      option.text = course.value;
      elCity.add(option);
    }
  
    elCity.selectedIndex = 0;
  }

  function updateCitiesOptionsState(cityListJSON) {
    cityListArr = JSON.parse(cityListJSON);
    var elCity = document.getElementById("select_city_state");
    while (elCity.options.length > 0) {
      elCity.remove(0);
    }
  
    //console.log(selectedRegion);
    for (i = 0; i < cityListArr.length; i++) {
      var course = cityListArr[i];
      var option = document.createElement("option");
      option.value = course.value;
      option.text = course.value;
      elCity.add(option);
    }
  
    elCity.selectedIndex = 0;
  }


function callLeadApi(requestType, apiName, prdAPI, headers, payload = null) {
    var url = API_BL + apiName;
    var prdUrl = prdAPI; //APP_URL+
    callApiForLead(requestType, url, prdUrl, headers, payload);
}





function validateFields(i) {

    fullName = document.getElementById("name" + i).value.trim();
    if (fullName == undefined || fullName == null || fullName.length == 0) {
        document.getElementById("fullname_error" + i).innerHTML = "Please enter Student's full name";
        return true;
    }
    document.getElementById("fullname_error" + i).innerHTML = "";


    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    if (mobileNumber == undefined || mobileNumber == null || mobileNumber.length == 0) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter Student's Phone Number";
        return true;
    }

    var mobileRegex = /^[6-9][0-9]{9}$/;
    if (mobileRegex.test(String(mobileNumber).toLowerCase()) === false) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter a valid 10-digit mobile number";
        return true;
    }
    document.getElementById("mobile_error" + i).innerHTML = "";

    var email = document.getElementById("email" + i).value.trim();
    if (email == undefined || email == null || email.length == 0) {
        document.getElementById("email_error" + i).innerHTML = "Please enter Student's Email";
        return true;
    }
    document.getElementById("email_error" + i).innerHTML = "";

    var course = document.getElementById("course" + i).value.trim();
    if (course == undefined || course == null || course == 'Select Course' || course.length == 0) {
        document.getElementById("course_error" + i).innerHTML = "Please select Course";
        return true;
    }
    document.getElementById("course_error" + i).innerHTML = "";

    var select_region = document.getElementById("select_region" + i).value.trim();
if (select_region == undefined || select_region == null || select_region.length == 0 || select_region=="Select State") {
  document.getElementById("select_region_error" + i).innerHTML = "Please select state";
  return true;
}
document.getElementById("select_region_error" + i).innerHTML = "";


  var city = document.getElementById("select_city" + i).value.trim();
  if (city == undefined || city == null || city.length == 0) {
    document.getElementById("city_error" + i).innerHTML = "Please enter City";
    return true;
  }
  document.getElementById("city_error" + i).innerHTML = "";


    return false;
}



function startLeadProcess(i) {

    let validationError = validateFields(i);
    if (validationError) {
        return;
    }
    // document.getElementById("proceed_to_pay").disabled = true;

    var fullName = document.getElementById("name" + i).value.trim();
    leadSource = document.getElementById("source" + i).value.trim();
    pid = document.getElementById("pid" + i).value.trim();
    var email = document.getElementById("email" + i).value.trim();
    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    var course = document.getElementById("course" + i).value.trim();
    var city = document.getElementById("select_city" + i).value.trim();
    var state = document.getElementById("select_region" + i).value.trim();
    var couponCode,
        element = document.getElementById("couponCode" + i);
    if (element != null) {
        couponCode = element.value;
        var prdAPI = "https://vidyamandir.com/VMC_Medical.html";
    } else {
        var prdAPI = "https://vidyamandir.com/VMC_Medical.html";

    }
    var splitNames = fullName.split(" ");
    if (splitNames.length > 1) {
        firstName = splitNames.slice(0, splitNames.length - 1).join(" ");
        lastName = splitNames[splitNames.length - 1];
    } else {
        firstName = fullName;
        lastName = "";
    }

    let json = {
        name: fullName,
        course: document.getElementById("course" + i).value.trim(),
        email: document.getElementById("email" + i).value.trim(),
        phone: document.getElementById("mobile" + i).value.trim(),
        state:document.getElementById("select_region" + i).value.trim(),
        city : document.getElementById("select_city" + i).value.trim(),
        source: document.getElementById("source" + i).value.trim(),
        url:prdAPI,
    };
    var jsonStr = JSON.stringify(json);
    var headers = {
        "Content-Type": "application/json",
        SupportedApiVersion: "1",
    };
    callLaravelApi("POST", "/api/medical_enquiry", medical_enqury_msg, headers, jsonStr);


}

function medical_enqury_msg()
{
    $(".msgg").css("display","block");
}


function callLaravelApi(requestType, apiName, callback, headers, payload = null) {
    var url = LARAVEL_API + apiName;
    callApiForValues(requestType, url, callback, headers, payload);
}

function regionOptionSelected() {
  
    var regionChoice = document.getElementById("select_region1");
    var selectedIndex = regionChoice.selectedIndex;
    if (selectedIndex == 0) {
      selectedRegion = null;
    } else {
      callWPApi(
        "GET",
        "/cities/" + regionChoice.selectedOptions[0].text,
        updateCitiesOptions,
        {},
        null
      );
      //selectedRegion = regionList[selectedIndex - 1];
    }
  }

  function regionOptionSelectedState() {
  
    var regionChoice = document.getElementById("select_region_state");
    var selectedIndex = regionChoice.selectedIndex;
    if (selectedIndex == 0) {
      selectedRegion = null;
    } else {
      callWPApi(
        "GET",
        "/cities/" + regionChoice.selectedOptions[0].text,
        updateCitiesOptionsState,
        {},
        null
      );
      //selectedRegion = regionList[selectedIndex - 1];
    }
  }



  function callWPApi(requestType, apiName, callback, headers, payload = null) {
    var url = API_WP + apiName;
    callApiForValues(requestType, url, callback, headers, payload);
  }

  function callApiForValues(
    requestType,
    apiUrl,
    callback,
    headers,
    payload = null
  ) {
    requestInProcessing++;
    //showLoader();
    let xhttp = new XMLHttpRequest();
    xhttp.open(requestType, apiUrl, true);
    xhttp.onreadystatechange = function () {
      if (this.readyState === 4) {
        requestInProcessing--;
        hideLoader();
        if (this.status === 200) {
          callback(this.responseText);
        } else if (this.response == null && this.status === 0) {
          console.log("The computer appears to be offline.");
        } else {
          console.log("Some error occured in api ");
        }
      }
    };
    for (let key in headers) {
      xhttp.setRequestHeader(key, headers[key]);
    }
    xhttp.send(payload);
  }