
var USE_STAGING = false;
var SURL = "https://marketplace.vidyamandir.com/api/status/success?source=web";
var FURL = "https://marketplace.vidyamandir.com/api/status/failure?source=web&cb=";
var CURL = "https://marketplace.vidyamandir.com/api/status/cancel?source=web&cb=";
let API_MARKET_PLACE = "https://marketplace.vidyamandir.com";
let API_BL = "https://bl.vidyamandir.com";
let APP_URL = "https://webapp.vidyamandir.com";



if (window.location.origin == "https://stgvmcweb.vidyamandir.com" || window.location.hostname == "127.0.0.1" || window.location.hostname == "localhost") {
	USE_STAGING = true;
	SURL = "https://stgvmcmarketplace.vidyamandir.com/api/status/success?source=web";
	FURL = "https://stgvmcmarketplace.vidyamandir.com/api/status/failure?source=web&cb=";
	CURL = "https://stgvmcmarketplace.vidyamandir.com/api/status/cancel?source=web&cb=";
	API_MARKET_PLACE = "https://stgvmcmarketplace.vidyamandir.com";
	API_BL = "https://stgvmcbl.vidyamandir.com";
    APP_URL = "https://webapp.vidyamandir.com";
   
   
}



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

var requestInProcessing = 0;
// function showLoader() {
// 	if (requestInProcessing <= 0) {
// 		return;
// 	}
// 	document.getElementById("processing_overlay").hidden = false;
// }

function hideLoader() {
	if (requestInProcessing > 0) {
		return;
	}
	document.getElementById("processing_overlay").hidden = true;
}




function callApiForLead(requestType, apiUrl,prdUrl, headers, payload = null) {
	requestInProcessing++;
	// showLoader();
	let xhttp = new XMLHttpRequest();
	xhttp.open(requestType, apiUrl, true);
	xhttp.onreadystatechange = function () {
		if (this.readyState === 4) {
			requestInProcessing--;
			// hideLoader();
			if (this.status === 200) {
				var apiResponse = JSON.parse(this.response);
				// console.log(apiResponse)
				if(apiResponse.response == null){
					console.log(apiResponse.error)
                  alert(apiResponse.error.errorMessage);

				}else if(apiResponse.response.status == "Success"){
					console.log("Success.");
					window.location = prdUrl;
				}else{

					console.log("Some error occured in leadsquared api ", apiUrl);
					
				}
			    				
			} else if (this.status === 0) {
				console.log("The computer appears to be offline.");
			}else {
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



function callLeadApi(requestType, apiName,prdAPI, headers, payload = null) {
	var url = API_BL+apiName;
	var prdUrl= prdAPI;//APP_URL+
	callApiForLead(requestType, url,prdUrl, headers, payload);
}





function validateFields(i) {

	fullName = document.getElementById("name"+i).value.trim();
	if (fullName == undefined || fullName == null || fullName.length == 0) {
		document.getElementById("fullname_error"+i).innerHTML = "Please enter Student's full name";
		return true;
	}
	document.getElementById("fullname_error"+i).innerHTML = "";
	

	var mobileNumber = document.getElementById("mobile"+i).value.trim();
	if (mobileNumber == undefined || mobileNumber == null || mobileNumber.length == 0) {
		document.getElementById("mobile_error"+i).innerHTML = "Please enter Student's Phone Number";
		return true;
	}
	
	var mobileRegex = /^[6-9][0-9]{9}$/;
	if (mobileRegex.test(String(mobileNumber).toLowerCase()) === false) {
		document.getElementById("mobile_error"+i).innerHTML = "Please enter a valid 10-digit mobile number";
		return true;
	}
	document.getElementById("mobile_error"+i).innerHTML = "";
		
	var email = document.getElementById("email"+i).value.trim();
	if (email == undefined || email == null || email.length == 0) {
		document.getElementById("email_error"+i).innerHTML = "Please enter Student's Email";
		return true;
	}
	document.getElementById("email_error"+i).innerHTML = "";
	
	var city = document.getElementById("city"+i).value.trim();
	if (city == undefined || city == null || city.length == 0) {
		document.getElementById("city_error"+i).innerHTML = "Please enter City";
		return true;
	}
	document.getElementById("city_error"+i).innerHTML = "";
	
	var course = document.getElementById("course"+i).value.trim();
	if (course == undefined || course == null || course == 'Select Course' || course.length == 0) {
		document.getElementById("course_error"+i).innerHTML = "Please select Course";
		return true;
	}
	document.getElementById("course_error"+i).innerHTML = "";
	
	
	return false;
}



function startLeadProcess(i) {
	
	let validationError = validateFields(i);
	if (validationError) {
		return;
	}
    // document.getElementById("proceed_to_pay").disabled = true;

    var fullName = document.getElementById("name"+i).value.trim();
    leadSource = document.getElementById("source"+i).value.trim();
    pid = document.getElementById("pid"+i).value.trim();
    var email = document.getElementById("email"+i).value.trim();
    var city = document.getElementById("city"+i).value.trim();
    var mobileNumber = document.getElementById("mobile"+i).value.trim();
    var course = document.getElementById("course"+i).value.trim();
    var couponCode,
	element = document.getElementById("couponCode"+i);
	if (element != null) {
	    couponCode = element.value;
	    var prdAPI= "https://www.vidyamandir.com/vmc-demo-classes.html";
	}
	else {
		var prdAPI= "https://www.vidyamandir.com/vmc-demo-classes.html";
	    
	}
	var splitNames = fullName.split(" ");
	if (splitNames.length > 1) {
		firstName = splitNames.slice(0, splitNames.length - 1).join(" ");
		lastName = splitNames[splitNames.length - 1];
	} else {
		firstName = fullName;
		lastName = "";
	}
	
    var apiName="/vmc/insertleadSquardRequest";
  	
	var json = 	[

				{
				"Attribute": "FirstName",
				"Value": firstName
				},
				{
				"Attribute": "LastName",
				"Value": lastName
				},
				{
				"Attribute": "EmailAddress",
				"Value": email
				},
				{
				"Attribute": "Phone",
				"Value": mobileNumber
				},
				{
				"Attribute": "mx_City",
				"Value": city
				},
				{
				"Attribute": "mx_Course",
				"Value": course
				},
				{
				"Attribute": "Source",
				"Value": leadSource
				}

			];
	var jsonStr = JSON.stringify(json);
	var headers = {
		"Content-Type": "application/json",
		"SupportedApiVersion": 1
	};
    

   callLeadApi("POST", apiName,prdAPI,headers, jsonStr);
	
}
