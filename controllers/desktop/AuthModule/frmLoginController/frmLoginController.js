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
     var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
     AuthPresenter.initializePresentationController();
     var loginStatus = AuthPresenter.getCustomInfo("loginStatus");
     if(loginStatus !== "" && loginStatus !== null && loginStatus !== undefined && loginStatus === "Failed") {
         this.showErrorLoginScreen();
     } else {
         this.hideErrorLoginScreen();
     }
   } catch(e) {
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
      this.view.FailurePopup.btnResendLink.onClick = this.hideErrorLoginScreen;
      this.fetchApplicationProperties();
    } catch(e) {
    }
  },
 
  /**
  * Method: loginViaKeyCloak
  * This method prepares login options and initiates
    the login process through Keycloak authentication.
  * Parameters: None
  * Returns: Nothing
  */
  loginViaKeyCloak : function() {
    try {
      var options = {};
      options.include_profile = true;
      var loginOptions = {};
      loginOptions.isSSOEnabled = true;
      loginOptions.continueOnRefreshError = false;
      loginOptions.persistLoginResponse = false;
      options.loginOptions = loginOptions;
      this.doLoginViaKeyCloak(options);
    } catch(e) {
    }
  },
 
  /**
  * Method: doLoginViaKeyCloak
  * This method invokes the AuthModule presentation controller
    to perform login via Keycloak with the provided options.
  * Parameters:
    *options - Configuration object containing login settings
  * Returns: Nothing
  */
  doLoginViaKeyCloak: function(options) {
    try {
      var self=this;    
      var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      AuthPresenter.doLoginViaKeyCloak(options);
    } catch(e) {
    }
  },

  /**
  * Method: fetchApplicationProperties
  * This method calls the AuthModule presentation controller
    to fetch application-level configuration properties.
  * Parameters: None
  * Returns: Nothing
  */
  fetchApplicationProperties: function(options) {
    try {
      var self=this;    
      var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      AuthPresenter.fetchApplicationProperties(this.onFetchAppPropertiesSuccessCallback);
    } catch(e) {
    }
  },
 
  /**
  * Method: onFetchAppPropertiesSuccessCallback
  * This callback method is executed when application
    properties are successfully retrieved.
  * Parameters: None
  * Returns: Nothing
  */
  onFetchAppPropertiesSuccessCallback: function() {
    try {
      var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      var clientValues = authPresenter.getCustomInfo("CLIENT_PROPERTIES");
      this.view.lblFooterText.text = clientValues.LANDING_FOOTER_VALUE;
      this.loginViaKeyCloak();
    } catch(e) {
    }
  },

  /**
  * Method: showErrorLoginScreen
  * This method displays the login failure popup
    on the login screen when authentication fails.
  * Parameters: None
  * Returns: Nothing
  */
  showErrorLoginScreen: function() {
    try {
      this.view.flxFailurePopup.setVisibility(true);
      this.view.forceLayout();
    } catch(e) {
    }
  },

  /**
  * Method: hideErrorLoginScreen
  * This method hides the login failure popup
    from the login screen.
  * Parameters: None
  * Returns: Nothing
  */
  hideErrorLoginScreen: function() {
    try {
      this.view.flxFailurePopup.setVisibility(false);
      this.view.forceLayout();
    } catch(e) {
    }
  }

 });