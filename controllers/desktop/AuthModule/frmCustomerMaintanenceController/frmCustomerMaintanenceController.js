define([], function( ) {
 return {

    //Global variables
    updateEmailParams: false,
    updateStatusParams: false,
      pageSize: 0,
        updatedData: [],
        indexRecord: {
            sectionIndex: "",
            rowIndex: ""
        },
         onNavigate: function(){
             this.view.preShow = this.formPreShow;
             // Get page size from ClientAppProperties
               var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
               var clientdetail = AuthPresenter.getCustomInfo("CLIENT_PROPERTIES");

if (clientdetail &&
    clientdetail.PAGE_COUNT !== undefined &&
    clientdetail.PAGE_COUNT !== null
) {
    var pageCount = parseInt(clientdetail.PAGE_COUNT, 10);

    if (!isNaN(pageCount) && pageCount > 0) {
        this.pageSize = pageCount;
    }
}
         },
         //preshow
 formPreShow: function() {
     this.setHeader();
     this.setCustomersList();
     // Action binding of widgets 
     this.view.txtSearch.onKeyUp = this.onSearchDone;
     this.view.segUsers.onRowClick = this.usersList;
     this.view.flxBackToList.onTouchEnd = this.setCustomersList;
     this.view.segUsersList.onRowClick= this.viewRolesPopup;
     this.view.addRole.imgClose.onTouchEnd = this.closeRolesPopup;
     this.view.flxRolesPopup.isVisible = false;
     this.view.addRole.flxRadioBtnActive.onTouchEnd = this.activeStatus;
     this.view.addRole.flxRadioBtnDeactive.onTouchEnd = this.deactivateStatus;
     this.view.addRole.btnAction.onClick = this.showConfirmationPopup;;
     this.view.SuccessFailurePopup.btnResendLink.onClick = this.closeSuccessPopup;
     this.view.flxSuccessFailurePopup.isVisible = false;
     this.view.flxPagination.isVisible = false; 
     this.view.imgClearSearch.onTouchEnd = this.clearSearch;
     this.view.flxConfirmationPopup.isVisible = false;
     this.view.confirmationNewPopup.btnCancel.onClick = this.closeConfirmationPopup;
     this.view.confirmationNewPopup.btnYes.onClick = this.updateRoleDetails;
     this.view.confirmationNewPopup.imgClose.onTouchEnd = this.closeConfirmationPopup;
 },
 // confirmation popup visibility on
 showConfirmationPopup: function(){
     this.view.flxConfirmationPopup.isVisible = true;
      if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioActiveBg1078CA" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioBtnUnselected") {
           this.view.confirmationNewPopup.rTxPopupDescription.text = kony.i18n.getLocalizedString("i18n.BRI.deactivateConfirmationMessage");           
      } else if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioBtnUnselected" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioActiveBg1078CA") {
            this.view.confirmationNewPopup.rTxPopupDescription.text = kony.i18n.getLocalizedString("i18n.BRI.reactivateConfirmationMessage");            
      }
 },
 // confirmation popup visibility off
closeConfirmationPopup: function(){
 this.view.flxConfirmationPopup.isVisible = false;
},
//Hamburger selection logic
 setHeader : function(){
    this.view.hamburger.menuToBeHighlight({
                "parentId": "Customer Maintanence",
                "childId": ""
            });
             this.view.headerComponent.imgHamburgerIcon.onTouchEnd = this.setHamburger;
 },
 // Fetch customers list based on companyID
 setCustomersList: function(){
   var companyId = kony.mvc.MDAApplication.getSharedInstance().appContext.companyId;
    var params = {
       "filter": "userRole eq 'Admin' and companyId eq "+companyId
    };
    this.customerenrolldetails = "";
    this.view.txtSearch.text = "";
    this.view.lblSearchError.isVisible = false;
    this.view.flxSearchList.isVisible = true;
    this.view.flxUserListTitle.isVisible = true;
    this.view.flxCustomerList.isVisible = true;
    this.view.flxTopContainer.isVisible = false;
    this.view.flxBodySecations.isVisible = true;
    this.view.flxCustomerDetails.isVisible = false;
    this.view.flxUsersList.isVisible = false;
      var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      AuthPresenter.getEnrolledCustomers(params,this.successCustomersCallBack,this.errorCustomersCallBack);
 },
 //Success customers call back
 successCustomersCallBack: function(data){         
			if(data !== "" && data !== null && data !== undefined) {
		    data = data.customerenrolldetails;
            this.customerenrolldetails = data;
            //Pagination logic
            this.view.pagination.init(this.view.pagination, this.setCustomerSegData.bind(this), this.pageSize);
            this.view.pagination.setData(this.customerenrolldetails);
            }else{
               
               this.view.flxUsersHeader.isVisible = false;
        this.view.segUsers.isVisible = false;
        this.view.flxNoDetails.isVisible =true;
        this.view.flxPagination.isVisible = false;
      
            }
            
     },
   // Customers segment data
setCustomerSegData: function (paginatedData, currentPage, totalPages) {
    try {
        var scope = this;
        var segmentData = [];
        var data = paginatedData;

        if (totalPages > 1) {
            this.view.flxPagination.isVisible = true;
        } else {
            this.view.flxPagination.isVisible = false;
        }

        this.view.segUsers.rowTemplate = "flxUsersRowTemplate";

        for (var i = 0; i < data.length; i++) {
            segmentData.push({
                lblCompanyName: data[i].organizationName ? data[i].organizationName : "",
                lblCustomerCIF: data[i].customerId ? data[i].customerId : "",
                lblBankID: data[i].companyId ? data[i].companyId : "",
                lblAdminID: data[i].id ? data[i].id : ""
            });
        }

        scope.view.segUsers.widgetDataMap = {
            lblCompanyName: "lblCompanyName",
            lblCustomerCIF: "lblCustomerCIF",
            lblBankID: "lblBankID",
            lblAdminID: "lblAdminID"
        };

        scope.view.segUsers.setData(segmentData);
        this.view.lblCustomerList.text = kony.i18n.getLocalizedString("i18n.BRI.CustomerList")+" (" + segmentData.length + ")";
        this.customerenrolldetails = segmentData;
        scope.view.forceLayout();
       
        if(segmentData.length>0){
        this.view.flxUsersHeader.isVisible = true;
        this.view.segUsers.isVisible = true;
        this.view.flxNoDetails.isVisible =false;
     }else{
         this.view.flxUsersHeader.isVisible = false;
        this.view.segUsers.isVisible = false;
        this.view.flxNoDetails.isVisible =true;
        this.view.flxPagination.isVisible = false;
     }
    } catch (error) {
        kony.print("Error in setCustomerSegData: " + JSON.stringify(error));
    } finally {
        kony.application.dismissLoadingScreen();
    }
},
 //error call back
 errorCustomersCallBack: function(error){
  this.showError();
 kony.application.dismissLoadingScreen();
 },
 // clear search
 clearSearch: function(){
   this.view.txtSearch.text = "";
    this.view.flxUsersHeader.isVisible = true;
    this.view.segUsers.isVisible = true;
    this.view.flxNoDetails.isVisible =false;
    var data = this.customerenrolldetails;
    this.view.segUsers.setData(data);
    this.view.lblCustomerList.text = kony.i18n.getLocalizedString("i18n.BRI.CustomerList")+" (" +data.length+")";
    this.view.lblSearchError.isVisible = false;
     if(data.length>0){
        this.view.flxUsersHeader.isVisible = true;
        this.view.segUsers.isVisible = true;
        this.view.flxNoDetails.isVisible =false;
     }else{
         this.view.flxUsersHeader.isVisible = false;
        this.view.segUsers.isVisible = false;
        this.view.flxNoDetails.isVisible =true;
        this.view.flxPagination.isVisible = false;
     }
 },
 // Search customer name and CIF
 onSearchDone: function () {
    this.view.flxSearchList.isVisible = true;
    this.view.flxUserListTitle.isVisible = true;
    this.view.flxCustomerList.isVisible = true;
     this.view.flxTopContainer.isVisible = false;
     this.view.flxBodySecations.isVisible = true;
    this.view.flxCustomerDetails.isVisible = false;
    this.view.flxUsersList.isVisible = false;
    this.view.lblSearchError.isVisible = false;
    var data = this.customerenrolldetails;
    var filteredData;

    var searchString = this.view.txtSearch.text || "";
    searchString = searchString.trim();   //  remove spaces

    // If empty or only spaces, don't search
    if (searchString.length === 0) {
        // Optional: show full data again
        this.view.flxUsersHeader.isVisible = true;
        this.view.segUsers.isVisible = true;
        this.view.flxNoDetails.isVisible =false;
        this.view.segUsers.setData(data);
         this.view.lblCustomerList.text = kony.i18n.getLocalizedString("i18n.BRI.CustomerList")+" (" +data.length+")";
          if(data.length>0){
        this.view.flxUsersHeader.isVisible = true;
        this.view.segUsers.isVisible = true;
        this.view.flxNoDetails.isVisible =false;
     }else{
         this.view.flxUsersHeader.isVisible = false;
        this.view.segUsers.isVisible = false;
        this.view.flxNoDetails.isVisible =true;
        this.view.flxPagination.isVisible = false;
     }
        return;
    }

    searchString = searchString.toLowerCase();

    filteredData = data.filter(item => { 
        var customerCif = String(item.lblCustomerCIF || "").toLowerCase();
        var companyName = String(item.lblCompanyName || "").toLowerCase();
       
        return (
            customerCif.includes(searchString) ||
             companyName.includes(searchString)
        );
    });

    this.view.segUsers.setData(filteredData);
     this.view.lblCustomerList.text = kony.i18n.getLocalizedString("i18n.BRI.CustomerList")+" (" +filteredData.length+")";
     if(filteredData.length>0){
        this.view.flxUsersHeader.isVisible = true;
        this.view.segUsers.isVisible = true;
        this.view.flxNoDetails.isVisible =false;
     }else{
         this.view.flxUsersHeader.isVisible = false;
        this.view.segUsers.isVisible = false;
        this.view.flxNoDetails.isVisible =true;
        this.view.flxPagination.isVisible = false;
     }
},
// Fetch users List
usersList: function(){
    var selectedRow = this.view.segUsers.selectedRowIndex;
    if (!selectedRow) return;
            var rowIndex = selectedRow[1];
            var segData = this.view.segUsers.data;
            var selectedCustomer = segData[rowIndex]; 
            this.view.flxSearchList.isVisible = false;
    this.view.flxUserListTitle.isVisible = false;
    this.view.flxCustomerList.isVisible = false;
     this.view.flxTopContainer.isVisible = true;
     this.view.flxBodySecations.isVisible = false;
    this.view.flxCustomerDetails.isVisible = true;
    this.view.lblCustomerDetailTitle.text = selectedCustomer.lblCompanyName;
    this.view.lblCustomerCIFValue.text = selectedCustomer.lblCustomerCIF;
    this.view.lblBankIDValue.text = selectedCustomer.lblBankID;
     var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
			   var navData = {
									"custId": selectedCustomer.lblCustomerCIF,
                                    "companyId": selectedCustomer.lblBankID,
                                    "adminId": selectedCustomer.lblAdminID,
                                    "companyName": selectedCustomer.lblCompanyName
								};
                                authPresenter.setCustomInfo("selectedCustomerCIF", navData);
    this.setUsersList(selectedCustomer.lblCustomerCIF);
},
// Fetch Users API call
setUsersList(custId){
     var params = {
       "filter":  "customerId eq "+custId
    };
      var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      AuthPresenter.getEnrolledCustomers(params,this.successUserListCallBack,this.errorUserListCallBack);
},
// success callback users list
successUserListCallBack: function (data) {
var rawData = data.customerenrolldetails || [];

var filteredData = rawData.filter(function (item) {
    var userRole = (item.userRole || "").toLowerCase();
    var status = item.enrollStatus;

    if (userRole === "admin") {
        // Admin: exclude only Pending & Expired
        return (
            status !== "PENDING_EMAIL_VERIFICATION" &&
            status !== "EXPIRED"
        );
    } else {
        // Others: exclude Pending, Enrolled & Expired
        return (
            status !== "PENDING_EMAIL_VERIFICATION" &&
            status !== "ENROLLED" &&
            status !== "EXPIRED"
        );
    }
   
});
//Pagination handling
 this.view.pagination.init(this.view.pagination, this.setSegUsersData.bind(this), this.pageSize);
    this.view.pagination.setData(filteredData);

},
// Segment mapping of users
setSegUsersData: function (paginatedData, currentPage, totalPages) {
    try {
        var scope = this;
        var segmentData = [];

        if (totalPages > 1) {
            this.view.flxPagination.isVisible = true;
        } else {
            this.view.flxPagination.isVisible = false;
        }

        scope.view.flxUsersList.isVisible = true;
         var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
         var isDesktopWebApp =  AuthPresenter.isDesktopWeb();

        this.view.segUsersList.rowTemplate = isDesktopWebApp
            ? "flxUserListRowTemplate"
            : "flxUserRolesRow";

        this.view.flxUserListHeader.isVisible = isDesktopWebApp ? true : false;

        if (paginatedData) {
            data = paginatedData;

            for (var i = 0; i < data.length; i++) {
                var enrollstatus = "";
                var skin = "";

                // Only Active & Deactivated reach here
                if (
                    data[i].enrollStatus === "LoginActivated" ||
                    data[i].enrollStatus === "Enrolled" ||
                    data[i].enrollStatus === "ENROLLED"
                ) {
                    enrollstatus = "Active";
                    skin = "sknLblBg27AE60SemiBold10pxBr4px";
                } else {
                    enrollstatus = "Deactivated";
                    skin = "sknLblBgFEEDDFBDTSemiBold10pxBr4px";
                }
                
                var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                var maskPhoneNumber =  AuthPresenter.maskPhoneNumber(data[i].phoneNumber,"3");

                segmentData.push({
                    lblUserID: data[i].profileUserName || "",
                    lblFullName: data[i].fullName || "",
                    lblPhoneNumber: maskPhoneNumber || "",
                    lblEmailId: data[i].email || "",
                    lblUserRole: data[i].userRole || "",
                    lblStatus: {
                        text: enrollstatus,
                        skin: skin
                    },
                    lblRoleId: data[i].id
                });
            }

            scope.view.segUsers.widgetDataMap = {
                lblUserID: "lblUserID",
                lblFullName: "lblFullName",
                lblPhoneNumber: "lblPhoneNumber",
                lblEmailId: "lblEmailId",
                lblUserRole: "lblUserRole",
                lblStatus: "lblStatus",
                lblRoleId: "lblRoleId"
            };

            scope.view.segUsersList.setData(segmentData);
            scope.view.segUsersList.isVisible = segmentData.length > 0;
            scope.view.flxUserListHeader.isVisible = segmentData.length > 0;
            scope.view.flxNoUsers.isVisible = segmentData.length === 0;

            if (segmentData.length === 0) {
                this.view.lblUserTypeValue.text = "-";
                return;
            }

            this.fetchUserType();
            scope.view.forceLayout();

        } else {
            scope.view.segUsersList.isVisible = false;
            scope.view.flxUserListHeader.isVisible = false;
            scope.view.flxNoUsers.isVisible = true;
            this.view.lblUserTypeValue.text = "-";
        }

        this.view.flxUserListHeader.isVisible = isDesktopWebApp ? true : false;

    } catch (error) {
        kony.print("Error in setSegUsersData: " + JSON.stringify(error));
    } finally {
        kony.application.dismissLoadingScreen();
    }
},
// Error callback users
errorUserListCallBack: function(response){
   this.showError();
   kony.application.dismissLoadingScreen();
},
// Fetch User Type from customerDetails DB
fetchUserType: function(){
    var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
    var navData =  AuthPresenter.getCustomInfo("selectedCustomerCIF");
    var params = {
       "filter": "id eq "+navData.adminId + " and companyId eq "+navData.companyId
    };
   
      AuthPresenter.getCustomerDetails(params,this.successCustomerCallBack,this.errorCustomerCallBack);
},
// success call back
successCustomerCallBack: function(response){
   try {
    var customerDetails = (response && response.GetCustomerDetails) || [];
    var userMode = "";

    for (var i = 0; i < customerDetails.length; i++) {
        if (customerDetails[i] && customerDetails[i].userMode) {
            userMode = customerDetails[i].userMode;
            break; // stop once found
        }
    }

    // Default if not found
    if (!userMode) {
        userMode = "-";
    }

    this.view.lblUserTypeValue.text = userMode;

} catch (error) {
    kony.print("Error while setting userMode: " + JSON.stringify(error));
    this.view.lblUserTypeValue.text = "-";
} finally {
    kony.application.dismissLoadingScreen();
}
},
//error call back
errorCustomerCallBack: function(response){
   this.showError();
   kony.application.dismissLoadingScreen(); 
},
// view user details popup
viewRolesPopup: function () {
    var scope = this;

    // Show popup
    scope.view.flxRolesPopup.isVisible = true;

    // Disable save button by default
    scope.view.addRole.btnAction.skin = "sknBtnDisabledRadius8pxB5B6B616px";
    scope.view.addRole.btnAction.setEnabled(false);

    updateEmailParams = false;
    updateStatusParams = false;

    // Get selected row
    var selectedRow = scope.view.segUsersList.selectedRowIndex;
    if (!selectedRow) return;

    var rowIndex = selectedRow[1];
    var segData = scope.view.segUsersList.data || [];
    var selectedUser = segData[rowIndex];

    if (!selectedUser) return;

     var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
    var navData =  AuthPresenter.getCustomInfo("selectedCustomerCIF");

    // ===============================
    // Bind popup fields
    // ===============================
    scope.view.addRole.lblpopupTitle.text =
      kony.i18n.getLocalizedString("i18n.BRI.ManageUser")+  ": " + (selectedUser.lblFullName || "") + " ("+navData.companyName+")";

    scope.view.addRole.txtEnterName.text = selectedUser.lblUserID || "";
    scope.view.addRole.txtEnterName.setEnabled(false);
    scope.view.addRole.txtEnterName.skin = "sknTxtBoxBgEEF2F6Radius8px29292914px";
    scope.view.addRole.txtEmail.text = selectedUser.lblFullName || "";
    scope.view.addRole.txtEmail.setEnabled(false);
    scope.view.addRole.txtEmail.skin = "sknTxtBoxBgEEF2F6Radius8px29292914px";
    scope.view.addRole.txtEnterPhoneNumber.text = selectedUser.lblPhoneNumber || "";
    scope.view.addRole.txtEnterPhoneNumber.setEnabled(false);
    scope.view.addRole.txtEnterPhoneNumber.skin = "sknTxtBoxBgEEF2F6Radius8px29292914px";
    scope.view.addRole.txtAddress.text = selectedUser.lblUserRole || "";
    scope.view.addRole.txtAddress.setEnabled(false);
    scope.view.addRole.txtAddress.skin = "sknTxtBoxBgEEF2F6Radius8px29292914px";
    scope.view.addRole.txtAddressline2.text = selectedUser.lblEmailId || "";
    scope.view.addRole.txtAddressline2.setEnabled(false);
    scope.view.addRole.txtAddressline2.skin =  "sknTxtBoxBgEEF2F6Radius8px29292914px";
    scope.view.addRole.txtCountry.text = selectedUser.lblRoleId || "";

   
    if (selectedUser.lblStatus && selectedUser.lblStatus.text === kony.i18n.getLocalizedString("i18n.BRI.Active")) {
        scope.view.addRole.flxRadioBtnActive.skin = "sknFlxRadioActiveBg1078CA";
        scope.view.addRole.flxRadioBtnDeactive.skin = "sknFlxRadioBtnUnselected";
    } else {
        scope.view.addRole.flxRadioBtnActive.skin = "sknFlxRadioBtnUnselected";
        scope.view.addRole.flxRadioBtnDeactive.skin = "sknFlxRadioActiveBg1078CA";
    }

    scope.view.addRole.flxAddressSections.isVisible = true;

   
    // Enable / Disable radio buttons
   
    var enableRadios = function (flag) {
        scope.view.addRole.flxRadioBtnActive.setEnabled(flag);
        scope.view.addRole.flxRadioBtnDeactive.setEnabled(flag);
        scope.view.addRole.flxRadioBtnActive.opacity = flag ? 1 : 0.4;
        scope.view.addRole.flxRadioBtnDeactive.opacity = flag ? 1 : 0.4;
    };

    // Default: disabled
    enableRadios(false);

    var userType = (scope.view.lblUserTypeValue.text || "").toLowerCase();

   
    // MULTIPLE → enable for ALL users
   
    if (userType === "multiple") {
        enableRadios(true);
    }
else if (userType === "single") {

    var signers = segData.filter(function (item) {
        return item.lblUserRole === "Signer";
    });

    var activeSigners = signers.filter(function (item) {
        return item.lblStatus && item.lblStatus.text === kony.i18n.getLocalizedString("i18n.BRI.Active");
    });

    var role = selectedUser.lblUserRole;
    var isSigner = role === "Signer";
    var isAdmin = role === "Admin";

    var isSelectedSignerActive =
        selectedUser.lblStatus &&
        selectedUser.lblStatus.text === kony.i18n.getLocalizedString("i18n.BRI.Active");

    // Roles other than Signer/Admin → disabled
    if (!isSigner && !isAdmin) {
        return;
    }

    // Admin → always enabled in SINGLE
    if (isAdmin) {
        enableRadios(true);
        return;
    }

    // Signer logic
    // Case 1: Only ONE signer
    if (signers.length === 1) {
        enableRadios(true);
    }

    // Case 2: Multiple signers
    else if (signers.length > 1) {

        // All signers deactivated → all enabled
        if (activeSigners.length === 0) {
            enableRadios(true);
        }

        // At least one signer active → ONLY active signer enabled
        else if (isSelectedSignerActive) {
            enableRadios(true);
        }
        // else → deactivated signer remains disabled
    }

}
},
// close userdetails popup
closeRolesPopup: function(){
    this.view.flxRolesPopup.isVisible = false;
      this.view.flxConfirmationPopup.isVisible = false;
},
// activate user function
activeStatus: function(){
   updateStatusParams = true;
   this.view.addRole.flxRadioBtnActive.skin = "sknFlxRadioActiveBg1078CA";
    this.view.addRole.flxRadioBtnDeactive.skin = "sknFlxRadioBtnUnselected";
    this.view.addRole.btnAction.skin = "sknBtnBg1078CARadius8pxF8F9F916px";
    this.view.addRole.btnAction.setEnabled(true);
},
// deactivate user function
deactivateStatus: function(){
  updateStatusParams = true;
  this.view.addRole.flxRadioBtnActive.skin = "sknFlxRadioBtnUnselected";
  this.view.addRole.flxRadioBtnDeactive.skin = "sknFlxRadioActiveBg1078CA";
  this.view.addRole.btnAction.skin = "sknBtnBg1078CARadius8pxF8F9F916px";
  this.view.addRole.btnAction.setEnabled(true);
},
// Update userstatus
updateRoleDetails: function(){
    if(updateStatusParams){
        var params = {
                        "id": this.view.addRole.txtCountry.text 
                    };
                    if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioActiveBg1078CA" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioBtnUnselected") {
                        params.enrollStatus = "Deactivated";
                    } else if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioBtnUnselected" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioActiveBg1078CA") {
                        params.enrollStatus = "LoginActivated";
                    }
    }
     var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      AuthPresenter.updateUserStatus(params,this.successUpdateRolesCallBack,this.errorUpdateRolesCallBack);
},
// updatestatus successcallback
successUpdateRolesCallBack: function(response){
   if(response.status === "success"){
   this.sendEmailCustomerMaintenance();
   }
   else{
    this.showError();
    kony.application.dismissLoadingScreen();
   }
},
// updatestatus errorcallback
errorUpdateRolesCallBack: function(response){
this.showError();
kony.application.dismissLoadingScreen();

},
// close success/failure popup
closeSuccessPopup: function(){
      this.view.flxConfirmationPopup.isVisible = false;
    this.view.flxRolesPopup.isVisible = false;
    this.view.flxSuccessFailurePopup.isVisible = false;
    if(this.view.SuccessFailurePopup.lblVerifySuccessDescription.text === kony.i18n.getLocalizedString("i18n.BRI.FailureMessage")){
   // this.setCustomersList();
    }else{
   var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
    var selectedCustomer =  AuthPresenter.getCustomInfo("selectedCustomerCIF");
    this.setUsersList(selectedCustomer.custId);
    }
},
//Error popup
showError: function(){
    this.view.flxSuccessFailurePopup.isVisible = true;
    this.view.SuccessFailurePopup.lblpopupTitle.text = kony.i18n.getLocalizedString("i18n.BRI.failure");
    this.view.SuccessFailurePopup.imgVerificationSuccess.src = "failureicon.png";
    this.view.SuccessFailurePopup.lblVerifySuccessDescription.text = kony.i18n.getLocalizedString("i18n.BRI.FailureMessage");
},
//UserRolechange log table insertion
        logTableInsert: function(){
             var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
              var userinfo =  AuthPresenter.getCustomInfo("userinfo");
              var userStatus = "";
                if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioActiveBg1078CA" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioBtnUnselected") {
                        userStatus = "Deactivated";
                    } else if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioBtnUnselected" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioActiveBg1078CA") {
                        userStatus = "LoginActivated";
                    }
               var params = {
                     "adminUserId":userinfo.user_id,
                     "adminEmail": userinfo.Email ,
                     "adminStatus":"Active",
                     "userProfilerole": this.view.addRole.txtAddress.text,
                     "userProfileemail":this.view.addRole.txtAddressline2.text ,
                     "userProfilestatus": userStatus,
                     "companyId": userinfo.companyid,
                     "customerId":this.view.lblCustomerCIFValue.text ,
                     "branchId": userinfo.branchid,
                     "modifiedProfilefields":""
                    };
                     AuthPresenter.insertlogUserStatus(params,this.successlogCallBack,this.errorlogCallBack);
        },
       successlogCallBack: function(response){
        this.view.flxConfirmationPopup.isVisible = false;
    this.view.flxRolesPopup.isVisible = false; 
    this.view.flxSuccessFailurePopup.isVisible = true;
    this.view.SuccessFailurePopup.lblpopupTitle.text = kony.i18n.getLocalizedString("i18n.BRI.success");
    this.view.SuccessFailurePopup.imgVerificationSuccess.src = "successtick.png";
   

       if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioActiveBg1078CA" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioBtnUnselected") {
                       this.view.SuccessFailurePopup.lblVerifySuccessDescription.text = kony.i18n.getLocalizedString("i18n.BRI.DeactivationSuccess");
                    } else if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioBtnUnselected" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioActiveBg1078CA") {
                       this.view.SuccessFailurePopup.lblVerifySuccessDescription.text = kony.i18n.getLocalizedString("i18n.BRI.ActivationSuccess");
                    }
     kony.application.dismissLoadingScreen();
       } ,
       errorlogCallBack: function(response){
         kony.application.dismissLoadingScreen();
       },
       //Mobile breakpoint hamburger function
       setHamburger: function(){
        this.view.flxLeft.isVisible = this.view.flxLeft.isVisible ? false : true;
       },
// Activate/ Deactivate Email notification
sendEmailCustomerMaintenance: function(){
    var templateName = "";
      if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioActiveBg1078CA" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioBtnUnselected") {
                        templateName = "ACCOUNT_DEACTIVATION_SUCCESS";
                    } else if (this.view.addRole.flxRadioBtnDeactive.skin === "sknFlxRadioBtnUnselected" && this.view.addRole.flxRadioBtnActive.skin === "sknFlxRadioActiveBg1078CA") {
                        templateName = "ACCOUNT_REACTIVATION_SUCCESS";
                    }
    var params = {
    "email": this.view.addRole.txtAddressline2.text,
    "templateName":templateName,
    "customerName":this.view.addRole.txtEmail.text,
    "userId":this.view.addRole.txtEnterName.text
   }
     var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      AuthPresenter.sendEmailCustomerMaintenance(params,this.successEmailCallBack,this.errorEmailCallBack);
},
successEmailCallBack: function(response){
  this.logTableInsert();
  kony.application.dismissLoadingScreen();
},
errorEmailCallBack: function(){
   this.logTableInsert();
   kony.application.dismissLoadingScreen();
}
 }
 });