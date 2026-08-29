define([], function () {

  /**
   * Business Controller : AuthManager_BusinessController-
   * This controller acts as the Business Layer for the Auth Module.
   * Extends: kony.mvc.Business.Delegator
  */
  function AuthManager_BusinessController() {
    kony.mvc.Business.Delegator.call(this);
  }

  inheritsFrom(AuthManager_BusinessController, kony.mvc.Business.Delegator);

  /**
   * Method : doLoginViaKeyCloak
   * Handles user authentication using Keycloak Identity Service.
   * @param {Object} context - Login request parameters
   * @param {Function} onSuccess - Success callback
   * @param {Function} onError - Error callback
   * Returns: Nothing (asynchronous operation)
  */
  AuthManager_BusinessController.prototype.doLoginViaKeyCloak = function (context, onSuccess, onError) {
    var self = this;
    function successCallback(resSuccess) {
      var options = {
        "IdentityServiceName": "DbxKeyCloakLogin",
        "AuthParams": {
          "loginOptions": {
            "isOfflineEnabled": false
          }
        }
      };

      function TokenSuccessCallback(session_token) {
        kony.mvc.MDAApplication.getSharedInstance().appContext.userName = session_token.params.username;
        kony.mvc.MDAApplication.getSharedInstance().appContext.Email =session_token.params.user_attributes.Email;
        kony.mvc.MDAApplication.getSharedInstance().appContext.companyId = session_token.params.companyid;
        kony.mvc.MDAApplication.getSharedInstance().appContext.session_token = session_token.value;
        kony.setUserID(session_token.params.username);
        onSuccess(session_token.params.user_attributes);
      }

      function tokenErrorCallback(resTokenError) {
        onError(resTokenError);
      }
      try {
        authClient.getBackendToken(false, options, TokenSuccessCallback, tokenErrorCallback);
      } catch (err) {
        onError(err);
      }
    }

    function errorCallback(error) {
      onError(error);
    }
    try {
      authClient = KNYMobileFabric.getIdentityService("DbxKeyCloakLogin");
      authClient.login(context, successCallback, errorCallback);
    } catch (err) {
      onError(err);
    }
  };

  /**
     * Method : registerIdleTimeout
     * Registers application idle timeout.
     * @param {Number} timeout - Idle timeout in minutes
     * @param {Function} onSuccess - Callback triggered on timeout
     * @param {Function} onError
  */
  AuthManager_BusinessController.prototype.registerIdleTimeout = function (timeout, onSuccess, onError) {
    if (timeout === undefined)
      timeout = 5;
    kony.mvc.MDAApplication.getSharedInstance().appContext.IDLE_TIMEOUT = timeout;

    function timeOutCallback() {
      onSuccess({});
    }
    kony.application.registerForIdleTimeout(kony.mvc.MDAApplication.getSharedInstance().appContext.IDLE_TIMEOUT, timeOutCallback);
  };

  /**
     * Method : resetLocalStorage
     * Clears browser/application state by reloading the page.
     * @param context
     * @param onSuccess
     * @param onError
  */
  AuthManager_BusinessController.prototype.resetLocalStorage = function (context, onSuccess, onError) {
    try {
      location.reload();
      onSuccess();
    } catch (e) {
      onError(e);
    }
  };

  /**
     * Method : doKeyCloakLogout
     * Performs logout from Keycloak Identity Service.
     * @param context
     * @param onSuccess
     * @param onError
  */
  AuthManager_BusinessController.prototype.doKeyCloakLogout = function (context, onSuccess, onError) {
    var self = this;
    var integrationClient;
    var options = {
      "httpRequestOptions": {
        "timeoutIntervalForRequest": 60,
        "timeoutIntervalForResource": 600
      }
    };
    try {
      integrationClient = KNYMobileFabric.getIdentityService("DbxKeyCloakLogin");
      integrationClient.logout(
        function (result) {
          kony.mvc.MDAApplication.getSharedInstance().appContext.session_token = "";
          //Remove all the active OLB CSR assist windows
          var activeWindows = kony.mvc.MDAApplication.getSharedInstance().appContext.activeCSRAssistWindows;
          if (activeWindows && activeWindows.length > 0) {
            for (var count = 0; count < activeWindows.length; count++) {
              activeWindows[count].windowObject.close();
            }
          }
          //Remove all the active Loans CSR assist windows
          activeWindows = kony.mvc.MDAApplication.getSharedInstance().appContext.activeLoansCSRAssistWindows;
          if (activeWindows && activeWindows.length > 0) {
            for (count = 0; count < activeWindows.length; count++) {
              activeWindows[count].windowObject.close();
            }
          }
          onSuccess();
        },
        function (error) {
          onError(error);
        }, options);
    } catch (exception) {
      onError(exception);
    }
  };

  /**
     * Method : deregisterIdleTimeout
     * Unregisters the idle timeout when user logs out
  */
  AuthManager_BusinessController.prototype.deregisterIdleTimeout = function (context, onSuccess, onError) {
    kony.application.unregisterForIdleTimeout();
    onSuccess({});
  };

  /**
     * Method : getKeycloakUsers
     * Fetches list of users stored in Keycloak system
     * Service: KeyCloakObjService
     * Verb: getKeycloakUsers
  */
  AuthManager_BusinessController.prototype.getKeycloakUsers = function (onSuccess, onError) {
    var serviceName = "KeyCloakObjService";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "KeycloakUsers";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject
    };
    var verbName = "getKeycloakUsers";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  /* send Test Mail service call*/
  AuthManager_BusinessController.prototype.sendTestMail = function (params, onSuccess, onError) {
    var serviceName = "EmailTemplateServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "EmailTemplate";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "sendTestMail";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  /* get Email template service call*/
  AuthManager_BusinessController.prototype.getEmailTemplate = function (params, onSuccess, onError) {
    var serviceName = "EmailTemplateServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "EmailTemplate";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "getEmailTemplate";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  /* create Email Template service call*/
  AuthManager_BusinessController.prototype.createEmailTemplate = function (params, onSuccess, onError) {
    var serviceName = "EmailTemplateServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "EmailTemplate";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "createEmailTemplate";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  /*update Email template service call*/
  AuthManager_BusinessController.prototype.updateEmailTemplate = function (params, onSuccess, onError) {
    var serviceName = "EmailTemplateServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "EmailTemplate";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "updateEmailTemplate";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  /*delete email template service call*/
  AuthManager_BusinessController.prototype.deleteEmailTemplate = function (params, onSuccess, onError) {
    var serviceName = "EmailTemplateServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "EmailTemplate";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "deleteEmailTemplate";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  /*Template type service call*/
  AuthManager_BusinessController.prototype.gettemplateType = function (params, onSuccess, onError) {
    var serviceName = "EmailTemplateServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "EmailTemplate";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "gettemplateType";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.getEnrolledCustomers = function (params, onSuccess, onError) {
    var serviceName = "CustomerRoleServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "CustomerRole";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "getEnrolledDetails";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };

  AuthManager_BusinessController.prototype.getCustomerDetails = function (params, onSuccess, onError) {
    var serviceName = "CustomerDetailsObjService";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "GetCustomerDetails";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "getCustomerDetails";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };

  AuthManager_BusinessController.prototype.fetchApplicationProperties = function (onSuccess) {
    let configurationSvc = kony.sdk.getCurrentInstance().getConfigurationService();
    configurationSvc.getAllClientAppProperties(function (response) {
      var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
      authPresenter.setCustomInfo("CLIENT_PROPERTIES", response);
      kony.mvc.MDAApplication.getSharedInstance().appContext.IDLE_TIMEOUT = response.IDLE_TIMEOUT;
      onSuccess();
      kony.application.dismissLoadingScreen();
    }, function (err) {
      kony.application.dismissLoadingScreen();
    });
  }

  AuthManager_BusinessController.prototype.updateRoleDetails = function (params, onSuccess, onError) {
    var serviceName = "CustomerRoleServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "CustomerRole";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "updateEnrolldetail";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.Category = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject
    };
    var verbName = "getMessageCategory";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };

  AuthManager_BusinessController.prototype.inboxPreview = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "getAdminInboxPreview";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.OutboxPreview = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "getAdminOutboxPreview";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.getMessageEntireThread = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "getmessageentirethread";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.getAttachments = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "getattachment";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.attachmentsInsert = function (params, onSuccess, onError) {
    var userObj = kony.mvc.MDAApplication.getSharedInstance().getRepoManager().getRepository("MessageCategory");
    userObj.customVerb("attachmentsInsert", params, onSuccess, onError);

  };
  AuthManager_BusinessController.prototype.setComposeNewMail = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "createMessage";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.setComposeNewMessgeDetail = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "createMessageDetail";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.updateInboxReadStatus = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "updatemessageDetail";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };


  AuthManager_BusinessController.prototype.updateUserStatus = function (params, onSuccess, onError) {
    var serviceName = "CustomerRoleServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "CustomerRole";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "updateUserStatus";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };


  AuthManager_BusinessController.prototype.insertlogUserStatus = function (params, onSuccess, onError) {
    var serviceName = "CustomerRoleServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "CustomerRole";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "insertuserchangerolelog";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };

  AuthManager_BusinessController.prototype.sendEmailCustomerMaintenance = function (params, onSuccess, onError) {
    var serviceName = "EmailTemplateServices";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "EmailTemplate";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "SendEmailCustomerMaintenance";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };
  AuthManager_BusinessController.prototype.validateUserId = function (params, onSuccess, onError) {
    var serviceName = "Messages";
    var serviceType = "online";
    var objSvc = kony.sdk.getCurrentInstance().getObjectService(serviceName, { "access": serviceType });
    var objectName = "MessageCategory";
    var dataObject = new kony.sdk.dto.DataObject(objectName);
    var headerContent = {};
    var options = {
      "dataObject": dataObject,
      "queryParams": params,
      "headers": headerContent
    };
    var verbName = "userValidation";
    objSvc.customVerb(verbName, options, onSuccess, onError);
  };


  return AuthManager_BusinessController;

});