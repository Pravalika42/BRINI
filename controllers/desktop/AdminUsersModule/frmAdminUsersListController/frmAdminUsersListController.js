define({ 
 /**
     * Method: onNavigate
     * This method is automatically triggered when the form is navigated to.
     * Parameters: None
     * Returns: Nothing
 */
 onNavigate: function() {
     try {
        this.view.preShow = this.formPreShow;
    } catch(e) {
        kony.print("Error in onNavigate: " + e);
    }
 },

 /**
     * Method: formPreShow
     * This method is executed before the form is displayed to the user.
     * Parameters: None
     * Returns: Nothing
 */
 formPreShow: function() {
     try {
        this.setHeader();
        this.fetchUsers();
        this.bindActions();
        this.view.flxListBodyContainer.setVisibility(true);
        this.view.flxDetailsBodyContainer.setVisibility(false);
    } catch(e) {
    }
 },

 /**
     * Method: bindActions
     * This method binds UI events to their corresponding handlers.
     * Parameters: None
     * Returns: Nothing
 */
 bindActions: function() {
    try {
        var scope = this;
        this.view.segUsersList.onRowClick = function() {
            scope.mapDetailsSection();
        };
        this.view.flxBackToList.onTouchEnd = this.setUsersList;
    } catch(e) {
    }
 },

 /**
     * Method: fetchUsers
     * This method calls the AuthModule presentation controller
       to fetch the list of users from Keycloak.
     * Parameters: None
     * Returns: Nothing
 */
 fetchUsers: function() {
    try {
        var self=this;    
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
        AuthPresenter.fetchKeycloakUsers(this.fetchKeycloakUsersSuccessCallback, this.fetchKeycloakUsersErrorCallback);
    } catch(e) {
    }
 },

 /**
     * Method: fetchKeycloakUsersSuccessCallback
     * This callback is executed when the Keycloak users API call succeeds.
     * Parameters:
       *response - API response containing user data
     * Returns: Nothing
 */
 fetchKeycloakUsersSuccessCallback: function(response) {
    try {
        this.usersList = response;
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
        var userDetails = AuthPresenter.getCustomInfo("userinfo");
        var loggedInUserCompanyId = userDetails.companyid;
        var data = response.internalusers_view;
        var filteredArray = [];
        for(var i in data) {
            if(data[i].companyid === loggedInUserCompanyId) {
                filteredArray.push(data[i]);
            }
        }
        this.view.flxSuccessFailurePopup.isVisible = false;
        this.setSegUsersListData(filteredArray);
        kony.application.dismissLoadingScreen();
    } catch(e) {
    }
 },

 /**
     * Method: fetchKeycloakUsersErrorCallback
     * This method is triggered when the Keycloak users API fails.
     * Parameters:
       *errorResponse - API error response
     * Returns: Nothing
 */
 fetchKeycloakUsersErrorCallback: function(errorResponse) {
   try {
        this.showError();
        kony.application.dismissLoadingScreen();
    } catch(e) {
    }
 },

 /**
     * Method: setSegUsersListData
     * This method prepares and binds data to the Users List Segment.
     * Parameters:
       *data - Array of filtered user records
     * Returns: Nothing
 */
 setSegUsersListData: function(data) {
   try {
        var scope = this;
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
        var isDesktopWebApp = AuthPresenter.isDesktopWeb();
        this.view.segUsersList.rowTemplate = isDesktopWebApp ? "flxUsersListRowTemplate" : "flxUsersListRowMobileTemplate";
        this.view.segUsersList.sectionHeaderTemplate = isDesktopWebApp ? "flxUsersListHeader" : "";
        this.view.segUsersList.widgetDataMap = {
            "lblNo": "lblNo",
            "lblName": "lblName",
            "lblPhoneNumber": "lblPhoneNumber",
            "lblEmail": "lblEmail",
            "lblAddress": "lblAddress",
            "lblDepartment": "lblDepartment",
            "lblUserRole": "lblUserRole",
            "flxSeparator": "flxSeparator",
            "email": "email",
            "phoneNumber": "phoneNumber",
            "address": "address"
        };
        var header = {};
        var rowData = [];
        for (var i = 0; i < data.length; i++) {
            var id = i + 1;
            var phnNo = AuthPresenter.maskPhoneNumber(data[i].phoneNumber, 5);
            rowData.push({
                "lblNo": { "text": id.toString() },
                "lblName": { "text": data[i].Name },
                "lblPhoneNumber": { "text": phnNo },
                "lblEmail": { "text": data[i].Email ? data[i].Email : "-" },
                "lblAddress": { "text": data[i].address ? data[i].address : "-" },
                "lblDepartment": { "text": data[i].userRole ? data[i].userRole : "-" },
                "lblUserRole": { "text": "Admin" },
                "username": { "text": data[i].Username },
                "flxSeparator": { "isVisible": true }
            });
        }
        var groupedData = [];
        if (rowData.length > 0) {
            this.view.flxUsersListSection.isVisible = true;
        } else {
            this.view.flxUsersListSection.isVisible = false;
        }
        groupedData.push(header);
        groupedData.push(rowData);
        var segmentData = [];
        segmentData.push(groupedData);
        this.view.segUsersList.setData(segmentData);
        this.view.forceLayout();
    } catch(e) {
    }
 },
 /**
     * Method: setHeader
     * This method configures the form header.
     * Parameters: None
     * Returns: Nothing
 */
 setHeader : function(){
    try {
        this.view.hamburger.menuToBeHighlight({
            "parentId": "Employee Management",
            "childId": ""
        });
        this.view.headerComponent.imgHamburgerIcon.onTouchEnd = this.setHamburger;
    } catch(e) {
    }
 },
 /**
     * Method: setHamburger
     * This method toggles the visibility of the left side navigation menu.
     * Parameters: None
     * Returns: Nothing
 */
 setHamburger: function(){
    try {
        this.view.flxLeft.isVisible =
            this.view.flxLeft.isVisible ? false : true;
    } catch(e) {
    } 
 },
 /**
     * Method: mapDetailsSection
     * This method is triggered when a user selects a row
       in the users list segment.
     * Parameters: None
     * Returns: Nothing
 */
 mapDetailsSection: function() {
      try {
        var selectedRow = this.view.segUsersList.selectedRowIndex;
        if (!selectedRow) return;
        var rowIndex = selectedRow[1];
        var segData = this.view.segUsersList.data;
        var selectedUser = segData[0][1][rowIndex]; 
        this.view.lblName.text = selectedUser.lblName.text;
        this.view.lblPhoneNumber.text = selectedUser.lblPhoneNumber.text;
        this.view.lblEmail.text = selectedUser.lblEmail.text;
        this.view.lblAddress.text = selectedUser.lblAddress.text;
        this.view.lblUserIDValue.text = selectedUser.username.text;
        this.view.lblPasswordValue.text = "**********";
        this.view.lblUserTypeValue.text = selectedUser.lblUserRole.text;
        this.view.lblUserRoleValue.text = selectedUser.lblDepartment.text;
        this.view.flxListBodyContainer.setVisibility(false);
        this.view.flxDetailsBodyContainer.setVisibility(true);
        this.view.forceLayout();
    } catch(e) {
    }
},
 /**
     * Method: setUsersList
     * This method navigates back from the user details view
     * Parameters: None
     * Returns: Nothing
 */
 setUsersList: function() {
    try {
        this.view.flxListBodyContainer.setVisibility(true);
        this.view.flxDetailsBodyContainer.setVisibility(false);
        this.view.forceLayout();
    } catch(e) {
    }
 },
 /**
     * Method: showError
     * Displays a failure popup when a technical error occurs.
     * Parameters: None
     * Returns: Nothing
 */
 showError: function(){
    try {
        this.view.flxSuccessFailurePopup.isVisible = true;
        this.view.SuccessFailurePopup.lblpopupTitle.text = "Failure";
        this.view.SuccessFailurePopup.imgVerificationSuccess.src = "failureicon.png";
        this.view.SuccessFailurePopup.lblVerifySuccessDescription.text = "We are facing some technical issue. Please try again later.";
    } catch(e) {
    }
 }

 });