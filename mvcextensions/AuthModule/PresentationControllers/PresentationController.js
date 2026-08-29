define(["HamburgerMenuItem"], function (HamburgerMenuItem) {


  /**
   * Constructor: Auth_PresentationController
   * Presentation Controller responsible for handling
     authentication, messaging, templates, and user operations.
   * It extends kony.mvc.Presentation.BasePresenter and acts as
     the communication layer between UI controllers and the
      business controller (AuthManager).
   */
  function Auth_PresentationController() {
    kony.mvc.Presentation.BasePresenter.call(this);
  }

  /**
   * Inherit from Kony BasePresenter
  */
  inheritsFrom(Auth_PresentationController, kony.mvc.Presentation.BasePresenter);

  /**
   * Method: initializePresentationController
   * Initializes the presentation controller and
     prepares a storage object for custom information.
     Used to store temporary runtime data
   * Returns: Nothing
   */
  Auth_PresentationController.prototype.initializePresentationController = function () {
    this._customInfo = {};
  };

  /**
   * Method: doLoginViaKeyCloak
   * Initiates login through Keycloak authentication.
   * @param {Object} options - Keycloak login configuration
   */
  Auth_PresentationController.prototype.doLoginViaKeyCloak = function (options) {
    var self = this;

    function onSuccess(response) {
      self.setCustomInfo('userinfo', response);
      self.setIdleTimeout(kony.mvc.MDAApplication.getSharedInstance().appContext.IDLE_TIMEOUT);
      self.navigateTo('frmDashboard');
    }
    function onError(response) {
      kony.application.dismissLoadingScreen();
      var context = {
        "action": "downTime"
      };
      self.showErrorLoginScreen(context);
    }
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.doLoginViaKeyCloak(options, onSuccess, onError);
  };

  /**
   * Method: setIdleTimeout
   * Registers idle timeout for user session.
   * @param {Number} timeout - Idle timeout duration
   */
  Auth_PresentationController.prototype.setIdleTimeout = function (timeout) {
    var self = this;

    function idleTimeoutCompletionCallback(response) {
      self.onSessionExpire();
    }
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.registerIdleTimeout(timeout, idleTimeoutCompletionCallback);
  };

  /**
   * Method: fetchApplicationProperties
   * Fetches application level configuration values
   * @param {Function} onSuccess - callback executed after data retrieval
   */
  Auth_PresentationController.prototype.fetchApplicationProperties = function (onSuccess) {
    var self = this;

    function fetchAppPropertiesCompletionCallback(response) {
      onSuccess();
    }
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.fetchApplicationProperties(fetchAppPropertiesCompletionCallback);
  };

  /**
   * Method: onSessionExpire
   * Handles session expiration logic.
   * Stores expiration timestamp in cache
   * and triggers logout process.
   */
  Auth_PresentationController.prototype.onSessionExpire = function () {
    var self = this;
    kony.ds.save(new Date(), 'SessionExpired', { dsmode: "cache" });
    self.doLogout();
  };

  /**
   * Method: doLogout
   * Initiates logout procedure by calling
     Keycloak logout.
   */
  Auth_PresentationController.prototype.doLogout = function () {
    var self = this;
    self.doKeyCloakLogout();
  };

  /**
   * Method: showErrorLoginScreen
   * Displays login failure state.
   * Sets login status flag and redirects to login form.
   * @param {Object} context - error context information
   */
  Auth_PresentationController.prototype.showErrorLoginScreen = function (context) {
    var self = this;
    self.setCustomInfo("loginStatus", "Failed");
    self.navigateTo("frmLogin");
  };

  /**
   * Method: showLoginScreen
   * Navigates the application to the login form.
   */
  Auth_PresentationController.prototype.showLoginScreen = function (context) {
    var self = this;
    self.navigateTo("frmLogin");
  };

  /**
   * Method: navigateTo
   * Generic navigation utility to move between forms.
   * @param {String} formName - target form ID
   */
  Auth_PresentationController.prototype.navigateTo = function (formName) {
    var formToNavigate = new kony.mvc.Navigation(formName);
    formToNavigate.navigate();
  };

  /**
   * Method: doKeyCloakLogout
   * Executes logout from Keycloak and clears
     local storage data.
   */
  Auth_PresentationController.prototype.doKeyCloakLogout = function (logoutSuccessCallback, logoutErrorCallback) {
    var self = this;
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    logoutSuccessCallback = logoutSuccessCallback || self.logoutSuccessCallback.bind(self);
    logoutErrorCallback = logoutErrorCallback || self.logoutErrorCallback.bind(self);
    var loadingIndicatorComponent = new com.BRI.adminPortal.loadingIndicator({
      "id": "loadingIndicator",
      "isVisible": true,
      "layoutType": kony.flex.FREE_FORM,
      "masterType": constants.MASTER_TYPE_DEFAULT
    }, {}, {});
    loadingIndicatorComponent.setVisibility(true);
    kony.application.getCurrentForm().add(loadingIndicatorComponent)
    function onLogoutSuccess() {
      AuthManager.resetLocalStorage({}, function successfullyClearedData() { }, function failedToReload() { });
    }
    AuthManager.doKeyCloakLogout({}, onLogoutSuccess, logoutErrorCallback);
  };

  /**
     * Method: logoutSuccessCallback
     * This callback method is executed when the logout
     operation from Keycloak completes successfully.
    * @param {Object} context - Response context from logout operation
    * Returns: Nothing
  */
  Auth_PresentationController.prototype.logoutSuccessCallback = function (context) {
    var self = this;
    self.deRegisterIdleTimeout(context);
  };

  /**
     * Method: deRegisterIdleTimeout
     * Deregisters the idle timeout that was previously
     registered during login.
    * @param {Object} context - Context object (optional)
    * Returns: Nothing
  */
  Auth_PresentationController.prototype.deRegisterIdleTimeout = function (context) {
    var self = this;

    function deregisterCompletionCallback() { }
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.deregisterIdleTimeout({}, deregisterCompletionCallback);
  };

  /**
    * Method: logoutErrorCallback
    * This callback method is triggered when an error occurs
      during the logout process.
    * @param {Object} context - Error response from logout API
    * Returns: Nothing
  */
  Auth_PresentationController.prototype.logoutErrorCallback = function (context) {
    var self = this;
    if (context && context.opstatus === 107) {
      self.showLoginScreen(context);
    }
    else {
      context = {
        "action": "downTime"
      };
      self.showErrorLoginScreen(context);
    }
  };

  /**
  * Method: fetchKeycloakUsers
  * Retrieves Keycloak user list from backend.
  * @param {Function} onSuccess
  * @param {Function} onError
  */
  Auth_PresentationController.prototype.fetchKeycloakUsers = function (onSuccess, onError) {
    var self = this;
    kony.application.showLoadingScreen();
    function onSuccessCallBack(response) {
      onSuccess(response);
    }
    function onErrorCallBack(response) {
      kony.application.dismissLoadingScreen();
      onError(response);
    }
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.getKeycloakUsers(onSuccessCallBack, onErrorCallBack);
  };

  /**
   * Method: setCustomInfo
   * Stores runtime data in presentation controller.
   * @param {String} key
   * @param {*} value
   */
  Auth_PresentationController.prototype.setCustomInfo = function (key, value) {
    if (!this._customInfo) {
      this._customInfo = {};
    }
    this._customInfo[key] = value;
  };

/**
   * Method: formatModifiedTs
   * Format of Date
   **/
 Auth_PresentationController.prototype.formatModifiedTs = function (ts) {
    
    if (!ts) return "-";

    ts = ts.replace(".0", "").replace(" ", "T"); // safe parsing

    var date = new Date(ts);

    var monthNames = [
        "Jan","Feb","Mar","Apr","May","Jun",
        "Jul","Aug","Sep","Oct","Nov","Dec"
    ];

    return monthNames[date.getMonth()] + " " +
           String(date.getDate()).padStart(2,'0') + ", " +
           date.getFullYear();
  };
  /**
   * Method: getCustomInfo
   * Retrieves stored runtime data.
   * @param {String} key
   * @returns {*} stored value
   */
  Auth_PresentationController.prototype.getCustomInfo = function (key) {
    return this._customInfo[key];
  };

  /**
   * Method: isDesktopWeb
   * Utility method to detect device type.
   * Returns:
   * true  -> Desktop browser
   * false -> Mobile / Tablet
   */
  Auth_PresentationController.prototype.isDesktopWeb = function () {
    var userAgent = kony.os.deviceInfo().userAgent
    if ((/iphone/i.test(userAgent)) ||
      (/ipad/i.test(userAgent)) ||
      (/android/i.test(userAgent) && /mobile/i.test(userAgent)) ||
      (/android/i.test(userAgent))) {
      return false;
    }
    return true;
  };

  /**
  * Method: maskPhoneNumber
  * Masks phone number except last N digits.
  * @param {String} phone
  * @param {Number} unmaskDigits
  * @returns {String}
  */
  Auth_PresentationController.prototype.maskPhoneNumber = function (phone, unmaskDigits) {
    if (!phone) return "";
    phone = String(phone);
    if (phone.length <= unmaskDigits) {
      return phone; // nothing to mask
    }
    var maskedPart = phone.slice(0, -unmaskDigits).replace(/./g, "*");
    var lastUnmaskedDigits = phone.slice(-unmaskDigits);
    return maskedPart + lastUnmaskedDigits;
  };

  /**
    * Method: deleteEmailTemplate
    * Deletes an email template from the system.
    * @param {Object} params - Parameters required to identify the template to delete
    * @param {Function} onSuccessCallBack - Callback executed when deletion is successful
    * @param {Function} onErrorCallBack - Callback executed when deletion fails
    * Returns: Nothing
  */
  Auth_PresentationController.prototype.deleteEmailTemplate = function (params, onSuccessCallBack, onErrorCallBack) {
    var self = this;
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.deleteEmailTemplate(params, onSuccessCallBack, onErrorCallBack);
  };

  /**
    * Method: gettemplateType
    * Fetches available email template types for the current company.
    * Returns: Nothing
  */
  Auth_PresentationController.prototype.gettemplateType = function (timeout) {
    var self = this;
    kony.application.showLoadingScreen();
    function onSuccessCallBack(response) {
      var navObj = new kony.mvc.Navigation("frmCreateTemplate");
      var navData = {
        "templateType": response,

      };
      var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      authPresenter.setCustomInfo("EMAIL_TEMPLATETYPE", navData);
      navObj.navigate(navData);
      kony.application.dismissLoadingScreen();
    }
    function onErrorCallBack(response) {
      kony.application.dismissLoadingScreen();
      onError(response);
    }
    var companyId = kony.mvc.MDAApplication.getSharedInstance().appContext.companyId;
    var params = {
      "filter": "companyId eq " + companyId // if companyId is numeric, no quotes; if string, use: `'"+companyId+"'"` 
    };
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.gettemplateType(params, onSuccessCallBack, onErrorCallBack);
  };

  /**
    * Method: getEmailtemplate
    * Fetches email templates configured for the current company.
    * @param {Number} timeout - (Unused parameter)
    * Returns: Nothing
  */
  Auth_PresentationController.prototype.getEmailtemplate = function (record) {
    var self = this;
    kony.application.showLoadingScreen();
    var navObj = new kony.mvc.Navigation("frmEmailTemplate");
    function onSuccessCallBack(response) {
      var navData = {
        "emailTemplate": response,
      };
      if(record&&record==="SucessToast"){ 
            navData.SucessToast=true;
        }
        if(record&&record==="SucessToastTemplate"){ 
            navData.SucessToastTemplate=true;
        }
      var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      authPresenter.setCustomInfo("get_EmailTemplate", navData);
      navObj.navigate(navData);
      kony.application.dismissLoadingScreen();
      
    }
    function onErrorCallBack(response) {
      kony.application.dismissLoadingScreen();
      var navData = {
        "ErroremailTemplate": response,
      };
      navObj.navigate(navData);
    }
    var companyId = kony.mvc.MDAApplication.getSharedInstance().appContext.companyId;
    var params = {
      "filter": "companyId eq " + companyId // if companyId is numeric, no quotes; if string, use: `'"+companyId+"'"` 
    };
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.getEmailTemplate(params, onSuccessCallBack, onErrorCallBack);
  };

  /**
     * Method: sendTestMail
     * Sends a test email to verify the email template configuration.
     * @param {Object} data - Email data used to send the test email
     * @param {Function} successCallBack - Executed when email is sent successfully
     * @param {Function} errorCallback - Executed when sending email fails
     * Returns: Nothing
   */
  Auth_PresentationController.prototype.sendTestMail = function (data, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.sendTestMail(data, successCallBack, errorCallback);
  };

  /**
     * Method: createEmailTemplate
     * Creates a new email template in the system.
     * @param {Object} data - Template details
     * @param {Function} onSuccessCallBack - Executed after successful creation
     * @param {Function} onErrorCallBack - Executed if creation fails
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.createEmailTemplate = function (data, onSuccessCallBack, onErrorCallBack) {
    var self = this;
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.createEmailTemplate(data, onSuccessCallBack, onErrorCallBack);
  };

  /**
     * Method: updateEmailTemplate
     * Updates an existing email template.
     * @param {Object} data - Updated template details
     * @param {Function} onSuccessCallBack - Executed when update succeeds
     * @param {Function} onErrorCallBack - Executed when update fails
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.updateEmailTemplate = function (data, onSuccessCallBack, onErrorCallBack) {
    var self = this;
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.updateEmailTemplate(data, onSuccessCallBack, onErrorCallBack);
  };

  /**
     * Method: getEnrolledCustomers
     * Fetches the list of customers enrolled in the system.
     * @param {Object} params - Filter parameters
     * @param {Function} successCallBack - Success handler
     * @param {Function} errorCallback - Error handler
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.getEnrolledCustomers = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();

    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.getEnrolledCustomers(params, successCallBack, errorCallback);
  };

  /**
     * Method: getCustomerDetails
     * Fetches detailed information about a specific customer.
     * @param {Object} params - Customer identifier
     * @param {Function} successCallBack
     * @param {Function} errorCallback
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.getCustomerDetails = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();

    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.getCustomerDetails(params, successCallBack, errorCallback);
  };

  /**
     * Method: updateRoleDetails
     * Updates role information of a customer or user.
     * @param {Object} params - Role update parameters
     * @param {Function} successCallBack
     * @param {Function} errorCallback
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.updateRoleDetails = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();

    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.updateRoleDetails(params, successCallBack, errorCallback);
  };

  /**
     * Method: Category
     * Fetches message categories used in messaging modules.
     * @param {Object} params - (Currently overridden internally)
     * @param {Function} successCallBack
     * @param {Function} errorCallback
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.Category = function (params, successCallBack, errorCallback) {
    var params = {};
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.Category(params, successCallBack, errorCallback);
  };

  /**
     * Method: inboxPreview
     * Fetches preview list of inbox messages.
     * @param {Object} params - Request parameters
     * @param {Function} successCallBack
     * @param {Function} errorCallback
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.inboxPreview = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.inboxPreview(params, successCallBack, errorCallback);
  };

  /**
     * Method: inboxcount
     * Fetches the unread inbox message count for the logged-in user’s company.
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.inboxcount = function () {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    var user = this.getCustomInfo('userinfo');
    var params = {
      companyId: user.companyid
    }
    function successCallBack(response) {
      var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      if (response && response.MessageCategory && response.MessageCategory.length > 0 &&
        typeof response.MessageCategory[0].totalUnreadByBankCount !== 'undefined') {
        AuthPresenter.setCustomInfo("unreadCount", response.MessageCategory[0].totalUnreadByBankCount);
        unreadCount = response.MessageCategory[0].totalUnreadByBankCount;
        var hamburger = kony.application.getCurrentForm().hamburger;
        var menuItems = hamburger.flxHamburger.widgets();
        menuItems.forEach(function (widget) {
          // Submenus live in flxSubMenu containers
          if (widget.id.indexOf("flxSubMenu") !== -1) {
            widget.widgets().forEach(function (subChild) {
              var label = subChild.widgets()[0];   // submenu label
              if (label && label.text && label.text.indexOf("Inbox") !== -1) {
                label.text = "Inbox (" + unreadCount + ")";
              }
            });
          }
        });
      }
      kony.application.dismissLoadingScreen();
    }
    function errorCallback(error) {
      kony.application.dismissLoadingScreen();
    }
    AuthManager.inboxPreview(params, successCallBack, errorCallback);
  };

  /**
     * Method: OutboxPreview
     * Fetches preview data of sent messages (Outbox).
     * @param {Object} params - Request parameters
     * @param {Function} successCallBack - Called when API returns success
     * @param {Function} errorCallback - Called when API fails
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.OutboxPreview = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.OutboxPreview(params, successCallBack, errorCallback);
  };

  /**
     * Method: getMessageEntireThread
     * Retrieves the complete conversation thread for a selected message.
     * @param {Object} params - Message identifiers
     * @param {Function} successCallBack
     * @param {Function} errorCallback
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.getMessageEntireThread = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.getMessageEntireThread(params, successCallBack, errorCallback);
  };

  /**
     * Method: getAttachments
     * Fetches attachments associated with a message.
     * @param {Object} params - Message identifiers
     * @param {Function} successCallBack
     * @param {Function} errorCallback
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.getAttachments = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.getAttachments(params, successCallBack, errorCallback);
  };


  /**
       * Method: setComposeMail
       * Initiates the process of composing and sending a new message.
       * @param {Object} param - Message data
       * @param {Function} errorCallBack - Error handler
       * Returns: Nothing
   */
  Auth_PresentationController.prototype.setComposeMail = function (param, errorCallBack) {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.setComposeNewMail(param, this.composeNewMessageSuccessCallback.bind(this, param, errorCallBack), errorCallBack);
  };

  /**
     * Method: composeNewMessageSuccessCallback
     * Executed after successfully creating a new message entry.
     * @param {Object} param - Original message data
     * @param {Function} errorCallBack
     * @param {Object} data - API response containing message ID
  */
  Auth_PresentationController.prototype.composeNewMessageSuccessCallback = function (param, errorCallBack, data) {
    kony.application.showLoadingScreen();
    var clientProperties = this.getCustomInfo("CLIENT_PROPERTIES");
    var profiledetail = this.getCustomInfo("userinfo");
    var request = {
      hasAttachmentsFlag: param.hasAttachment,
      createdByName: clientProperties.OTP_SPID,
      messageId: data.MessageCategory[0].messageId,
      messageStatus: "0",
      isDeleted: "0",
      createdby: param.createdby,
      messageDetailId: "",
      messageOwner: "1",
      createdByMail: clientProperties.EMAIL_MESSAGE_ADMIN,
      messageContent: param.message
    }
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    var successCallBack = this.composeNewMessageDetailSuccessCallback.bind(this, request, errorCallBack);
    //  var errorCallback = this.composeNewMessageDetailErrorCallback.bind(this);
    AuthManager.setComposeNewMessgeDetail(request, successCallBack, errorCallBack);
    // applicationManager.getNavigationManager().updateForm(viewModel, { appName: 'SecureMessageMA', friendlyName: currentForm });
  };

  Auth_PresentationController.prototype.composeNewMessageDetailSuccessCallback = function (params, errorCallBack, data) {
    if (params.hasAttachmentsFlag === "1") {
      this.addattachment(params, data, errorCallBack);
    } else {
      var currentForm = kony.application.getCurrentForm().id;
      if (currentForm === "frmMessages") {
        var previousForm = kony.application.getPreviousForm().id;
        var navObj = new kony.mvc.Navigation(previousForm);
        navObj.navigate();
      } else {
        var navObj = new kony.mvc.Navigation(currentForm);
        navObj.navigate();
      }
      kony.application.dismissLoadingScreen();
    }
  };

  /**
     * Method: composeNewMessageDetailSuccessCallback
     * Handles successful creation of message details.
 */
  Auth_PresentationController.prototype.composeNewMessageDetailErrorCallback = function (errMsg) {
    var currentForm = kony.application.getCurrentForm().id;
    if (currentForm === "frmMessages") {
      var previousForm = kony.application.getPreviousForm().id;
      var navObj = new kony.mvc.Navigation(previousForm);
      navObj.navigate();
    } else {
      var navObj = new kony.mvc.Navigation(currentForm);
      navObj.navigate();
    }
    kony.application.dismissLoadingScreen();
  };

  /**
     * Method: composeNewMessageErrorCallback
     * Handles failure creation of message details.
 */
  Auth_PresentationController.prototype.composeNewMessageErrorCallback = function (errMsg) {
    var currentForm = kony.application.getCurrentForm().id;
    if (currentForm === "frmMessages") {
      var previousForm = kony.application.getPreviousForm().id;
      var navObj = new kony.mvc.Navigation(previousForm);
      navObj.navigate();
    } else {
      var navObj = new kony.mvc.Navigation(currentForm);
      navObj.navigate();
    }
    kony.application.dismissLoadingScreen();
  };

  /**
     * Method: addattachment
     * Handles uploading attachments for a composed message.
     * @param {Object} param - message parameters
     * @param {Object} request - message detail response
     * @param {Function} errorCallBack
 */
  Auth_PresentationController.prototype.addattachment = function (param, request, errorCallBack) {
    kony.application.showLoadingScreen();
    var self = this;
    var fileobject = this.getCustomInfo("Fileobject");
    var userPrimaryDetails = this.getCustomInfo("userinfo");
    var attachmentsArray = [];
    var totalFiles = fileobject.length;
    var processedFiles = 0;
    for (var i = 0; i < fileobject.length; i++) {
      (function (index) {
        if (fileobject[index].isDraftAttachment === true) {
          processedFiles++;
          if (processedFiles === totalFiles) {
            finalizeInsert();
          }
          return;
        }
        var actualFile = fileobject[index].file;
        // -------- WEB (thinclient) --------
        if (kony.os.deviceInfo().name === "thinclient") {
          var reader = new FileReader();
          reader.onload = function (e) {
            var content = e.target.result.split(",")[1]; // remove data header
            pushAttachment(index, content);
          };
          reader.onerror = function () {
            processedFiles++;
          };
          reader.readAsDataURL(actualFile);
        }
        // -------- MOBILE / TABLET --------
        else {
          var content = kony.convertToBase64(actualFile);
          pushAttachment(index, content);
        }
      })(i);
    }
    function finalizeInsert() {
      var finalRequest = { attachments: attachmentsArray };
      var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;

      AuthManager.attachmentsInsert(
        finalRequest,
        self.attachmentsInsertSuccessCallback.bind(self, param),
        errorCallBack
      );
    }
    function pushAttachment(index, content) {
      var attachmentObj = {
        messageDetailId: (request.MessageCategory && request.MessageCategory.length > 0 && request.MessageCategory[0].messageDetailId) || param.messageDetailId,
        messageId: param.messageId,
        fileName: fileobject[index].file.name,
        fileType: fileobject[index].file.type,
        attachmentContent: content,
        companyId: userPrimaryDetails.companyid,
        isDeleted: "0",
        createdBy: param.createdby || applicationManager.getNavigationManager().getCustomInfo("loggedInuser"),
        fileSize: fileobject[index].file.size.toString()
      };
      attachmentsArray.push(attachmentObj);
      processedFiles++;
      if (processedFiles === totalFiles) {
        var finalRequest = {
          attachments: attachmentsArray
        };
        var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
        var successCallBack = self.attachmentsInsertSuccessCallback.bind(self, param);
        AuthManager.attachmentsInsert(
          finalRequest,
          successCallBack,
          errorCallBack
        );
      }
    }
  };

  /**
     * Method: attachmentsInsertSuccessCallback
     * This callback is executed after attachments are successfully
     inserted/uploaded to the backend.
    * @param {Object} param - Original message parameters used during attachment upload
    * @param {Object} data - API response after successful attachment insertion
    * Returns: Nothing
 */
  Auth_PresentationController.prototype.attachmentsInsertSuccessCallback = function (param, data) {
    this.setCustomInfo("Fileobject", null);

    var currentForm = kony.application.getCurrentForm().id;
    if (currentForm === "frmMessages") {
      var previousForm = kony.application.getPreviousForm().id;
      var navObj = new kony.mvc.Navigation(previousForm);
      navObj.navigate();
    } else {
      var navObj = new kony.mvc.Navigation(currentForm);
      navObj.navigate();
    }
    kony.application.dismissLoadingScreen();
  };

  /**
     * Method: attachmentsInsertErrorCallback
     * This callback is triggered when attachment upload fails.
     * @param {Object} data - Error response received from the API
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.attachmentsInsertErrorCallback = function (data) {
    var currentForm = kony.application.getCurrentForm().id;
    if (currentForm === "frmMessages") {
      var previousForm = kony.application.getPreviousForm().id;
      var navObj = new kony.mvc.Navigation(previousForm);
      navObj.navigate();
    } else {
      var navObj = new kony.mvc.Navigation(currentForm);
      navObj.navigate();
    }
    kony.application.dismissLoadingScreen();
  };

  /**
     * Method: updateInboxReadStatus
     * Updates the read/unread status of a message in the inbox.
     * @param {Object} param - Parameters containing message identifier and status
     * @param {Function} successCallBack - Callback executed after successful update
     * @param {Function} failureCallback - Callback executed if the update fails
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.updateInboxReadStatus = function (param, successCallBack, failureCallback) {
    kony.application.showLoadingScreen();
    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.updateInboxReadStatus(param, successCallBack, failureCallback);
  };

  /**
     * Method: updateUserStatus
     * Updates the status of a user in the system.
     * @param {Object} params - User status update parameters
     * @param {Function} successCallBack - Executed when update succeeds
     * @param {Function} errorCallback - Executed when update fails
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.updateUserStatus = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();

    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.updateUserStatus(params, successCallBack, errorCallback);
  };

  /**
     * Method: insertlogUserStatus
     * Inserts a log entry whenever a user's status changes.
     * @param {Object} params - Log information such as user ID, status change, timestamp
     * @param {Function} successCallBack - Executed when logging succeeds
     * @param {Function} errorCallback - Executed when logging fails
     * Returns: Nothing
 */
  Auth_PresentationController.prototype.insertlogUserStatus = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();

    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.insertlogUserStatus(params, successCallBack, errorCallback);
  };

  /**
     * Method: sendEmailCustomerMaintenance
     * Sends an email notification related to customer maintenance operations.
     * @param {Object} params - Email parameters (recipient, template, customer data)
     * @param {Function} successCallBack - Executed when email is sent successfully
     * @param {Function} errorCallback - Executed when email sending fails
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.sendEmailCustomerMaintenance = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();

    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.sendEmailCustomerMaintenance(params, successCallBack, errorCallback);
  };

  /**
     * Method: validateUserId
     * Validates the user ID based on the provided parameters.
     * @param {Object} params - Parameters containing user ID to validate
     * @param {Function} successCallBack - Executed when validation succeeds
     * @param {Function} errorCallback - Executed when validation fails
     * Returns: Nothing
  */
  Auth_PresentationController.prototype.validateUserId = function (params, successCallBack, errorCallback) {
    kony.application.showLoadingScreen();

    var AuthManager = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthManager").businessController;
    AuthManager.validateUserId(params, successCallBack, errorCallback);
  };
  // Formats a timestamp as Today/Yesterday/date with 12-hour time for display
  Auth_PresentationController.prototype.formatDateTimeForPreview = function (modifiedTs) {
    try {
      if (!modifiedTs) return "";
      var [datePart, timePart] = modifiedTs.split(" ");
      timePart = timePart.split(".")[0];
      var msgDate = new Date(modifiedTs.replace(" ", "T"));
      var today = new Date();
      var yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);
      function normalizeDate(d) {
        return new Date(d.getFullYear(), d.getMonth(), d.getDate());
      }
      var msgDateNorm = normalizeDate(msgDate);
      var todayNorm = normalizeDate(today);
      var yesterdayNorm = normalizeDate(yesterday);
      var hm = timePart.split(":");
      var time12 = this.formatTime24Hour(hm[0] + ":" + hm[1]);
      if (msgDateNorm.getTime() === todayNorm.getTime()) {
        return "(Today), " + time12;
      }
      if (msgDateNorm.getTime() === yesterdayNorm.getTime()) {
        return "(Yesterday), " + time12;
      }
      var options = {
        month: "long",
        day: "numeric",
      };
      return msgDate.toLocaleDateString("en-US", options) + ", " + time12;
    }
    catch (err) { err.message }

  };
  // Returns the image filename corresponding to a given file MIME type or attachment type
  Auth_PresentationController.prototype.getImageByType = function (type) {
    try {
      var imageMap = {
        "application/pdf": "pdf_image.png",
        "ATTACH_TYPE_PDF": "pdf_image.png",
        "text/plain": "txt_image.png",
        "ATTACH_TYPE_TXT": "txt_image.png",
        "image/jpeg": "jpeg_image.png",
        "ATTACH_TYPE_JPEG": "jpeg_image.png",
        "ATTACH_TYPE_JPG": "jpeg_image.png",
        "application/msword": "doc_image.png",
        "ATTACH_TYPE_DOC": "doc_image.png",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx_image.png",
        "ATTACH_TYPE_DOCX": "docx_image.png",
        "image/png": "png_image.png",
        "ATTACH_TYPE_PNG": "png_image.png",
        "application/vnd.ms-excel": "xls_image.png",
        "ATTACH_TYPE_XLS": "xls_image.png",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx_image.png",
        "ATTACH_TYPE_XLSX": "xlsx_image.png",
        "text/csv": "csv_image.png",
        "ATTACH_TYPE_CSV": "csv_image.png"
      };
      return imageMap[type] || "";
    } catch (error) {
      kony.print("Error in getImageByType: " + error.message);
      return "";
    }
  };

  // Converts a file size in bytes to a human-readable KB or MB string
  Auth_PresentationController.prototype.getReadableFileSize = function (fileSizeInBytes) {
    try {
      if (fileSizeInBytes < 1024 * 1024) {
        return (fileSizeInBytes / 1024).toFixed(2) + " KB";
      }
      return (fileSizeInBytes / (1024 * 1024)).toFixed(2) + " MB";
    } catch (error) {
      kony.print("Error in getReadableFileSize: " + error.message);
      return "";
    }
  };

  // Iterates over up to 5 attachments and triggers a download for each
  Auth_PresentationController.prototype.downloadMultipleAttachments = function (attachments) {
    try {
      if (!attachments) return;
      if (!Array.isArray(attachments)) {
        attachments = [attachments];
      }
      var max = Math.min(attachments.length, 5);
      for (var i = 0; i < max; i++) {
        this.downloadBase(attachments[i]);
      }
    } catch (error) {
      kony.print("Error in downloadMultipleAttachments: " + error.message);
    }
  };

  // Creates a temporary anchor element to trigger a browser download for a single attachment
  Auth_PresentationController.prototype.downloadBase = function (data) {
    try {
      var blob = this.base64ToBlob(data.attachmentContent, data.fileType);
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = data.fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      kony.print("Error in downloadBase: " + error.message);
    }
  };

  // Converts a Base64 string to a Blob object with the specified MIME type
  Auth_PresentationController.prototype.base64ToBlob = function (base64, mimeType) {
    try {
      var byteCharacters = atob(base64);
      var byteNumbers = new Array(byteCharacters.length);
      for (var i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      return new Blob([new Uint8Array(byteNumbers)], { type: mimeType });
    } catch (error) {
      kony.print("Error in base64ToBlob: " + error.message);
      return new Blob([], { type: mimeType });
    }
  };

  // Converts a time string to a 24-hour format with am/pm (without seconds)
  Auth_PresentationController.prototype.formatTime24Hour = function (timeStr) {
    try {
      const parts = timeStr.trim().split(/\s+/);
      const time = parts[0];
      const modifier = parts[1];

      let [hours, minutes] = time.split(":");
      let h = parseInt(hours, 10);

      let ampm = modifier ? modifier.toLowerCase() : (h >= 12 ? "pm" : "am");

      if (h === 12 && modifier && modifier.toLowerCase() === "am") {
        h = 0;
      } else if (h < 12 && modifier && modifier.toLowerCase() === "pm") {
        h += 12;
      }

      const formattedHours = h.toString().padStart(2, "0");
      return `${formattedHours}:${minutes} ${ampm}`;
    }
    catch (err) {
      kony.print(err.message);
    }
  };

  return Auth_PresentationController;
});