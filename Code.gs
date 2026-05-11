// Google Apps Script Web App for Indiana Roofing Restoration Contact Form

function doOptions(e) {
  return ContentService.createTextOutput("OK").setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch(e) {
        data = {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var action = data.action;
    
    if (action === "submitContact") {
      var name = data.name || "Unknown";
      var email = data.email || "No Email";
      var phone = data.phone || "No Phone";
      var details = data.details || "No details provided.";
      var transcript = data.transcript || "";
      
      // 1. Send Email Notification to the Business Owner
      var ownerEmail = "spservicesgroupinc@gmail.com"; 
      var subjectToOwner = "New Web Lead: " + name + " - Indiana Roofing Restoration";
      var messageToOwner = "You have a new contact form submission.\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n\n" +
        "Message/Details:\n" + details;
        
      if (transcript) {
        messageToOwner += "\n\n--- Chatbot Conversation Transcript ---\n" + transcript;
      }
        
      try {
        MailApp.sendEmail(ownerEmail, subjectToOwner, messageToOwner);
      } catch (mailErr) {
        console.error("Owner Mail Error: " + mailErr);
      }
      
      // 2. Send Auto-Responder "Thank You" Email to the Customer
      if (email !== "No Email" && email.indexOf("@") !== -1) {
        var subjectToCustomer = "We've received your request - Indiana Roofing Restoration";
        var messageToCustomer = "Hello " + name + ",\n\n" +
          "Thank you for contacting Indiana Roofing Restoration. We have successfully received your information.\n\n" +
          "Because storm damage can be stressful and overwhelming, our priority is to get your property inspected and secured as quickly as possible.\n\n" +
          "What happens next?\n" +
          "1. One of our insurance restoration specialists will review your details.\n" +
          "2. We will contact you shortly at " + phone + " to schedule your free, no-obligation drone-assisted inspection.\n" +
          "3. If damage is found, we will guide you through the entire insurance claims process to ensure you get a full, code-compliant restoration.\n\n" +
          "If you have any immediate questions or emergency situations, please call us directly at (555) 019-8273.\n\n" +
          "Remember: Storm Hit? We Handle the Insurance So You Don't Have To.\n\n" +
          "Best Regards,\n" +
          "The Team at Indiana Roofing Restoration\n" +
          "Licensed Indiana Contractor #RC10882\n" +
          "(555) 019-8273\n";
          
        try {
          MailApp.sendEmail(email, subjectToCustomer, messageToCustomer);
        } catch (mailErr2) {
          console.error("Customer Mail Error: " + mailErr2);
        }
      }
      
      // 3. Store the lead in a Google Sheet for data collection
      try {
        var sheetId = "YOUR_GOOGLE_SHEET_ID"; 
        if (sheetId !== "YOUR_GOOGLE_SHEET_ID" && sheetId.length > 10) {
          var sheet = SpreadsheetApp.openById(sheetId).getActiveSheet();
          var timestamp = new Date(); 
          sheet.appendRow([timestamp, name, email, phone, details, transcript]);
        }
      } catch (sheetError) {
        console.error("Google Sheets Error:", sheetError);
      }
      
      return ContentService.createTextOutput(JSON.stringify({ 
        success: true, 
        message: "Request processed successfully" 
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: "Invalid action: " + action
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.message || error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
