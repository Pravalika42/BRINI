define(function() {
    
    return {
        initialTemplateName: "",
        initialDescription: "",
        initialEditorContent: "",
        editorContent: "",
		editorEdited: false,
        override :false,
        /*Initialization of preshow, postshow*/
        init: function() {
            this.view.preShow = this.preShow;
            this.setHeader();
            this.view.postShow=this.postShow;
        },
        /*Action invoke functionality*/
        postShow: function() {
            var scope = this;
            scope.checkFlow();
            this.view.lblTemplateTypeError.isVisible=false;
            this.view.lsttemplatetype.skin="lst929393normal";
            var specialCharactersSet = "~#^|$%&*!@()_-+=}{][/|?,.><`':;\"\\";
            this.view.txtBoxEditField.restrictCharactersSet = specialCharactersSet;
            this.view.txtDescription.restrictCharactersSet = specialCharactersSet;
            this.view.confirmationPopup.imgClose.onTouchEnd = function() {
                scope.view.flxPopupContainer.isVisible = false;
            };
            this.view.confirmationPopup.btnCancel.onClick = function() {
                scope.view.flxPopupContainer.isVisible = false;
            };
            /*updateEmailTemplate*/
            this.view.confirmationPopup.btnYes.onClick = function() {
                 scope.view.flxPopupContainer.isVisible = false;
                 scope.override = true;
                 scope.saveTriggered = true;
                 scope.view.brwcontent.evaluateJavaScript("sendContentToParent();");
            };
           this.view.SuccessFailurePopup.btnResendLink.onClick = this.closeFailurePopup;
        },
        //service fail handle
        closeFailurePopup:function(){
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
        AuthPresenter.getEmailtemplate();
        this.view.flxSuccessFailurePopup.isVisible = false;
        },
         setHamburger: function(){
        this.view.flxLeft.isVisible = this.view.flxLeft.isVisible ? false : true;
       },
        setHeader: function() {
            this.view.hamburger.menuToBeHighlight({
                parentId: "Email Template",
                childId: ""
            });
         this.view.headerComponent.imgHamburgerIcon.onTouchEnd = this.setHamburger;
        },
        preShow: function() {
            var scope = this;
            //browser widget load success
         if (!this.messageListenerAdded) {
                this.messageListenerAdded = true;
                window.addEventListener("message", function(event) {
                    if (!event || !event.data) return;
                    if (typeof event.data !== "string") return;
                    var htmlContent = event.data;
                    // store editor content
                    this.editorContent = htmlContent;
                    // validate fields
                    if (this.validatefields) {
                        this.validatefields();
                    }
					if (this.saveTriggered) {
                      this.saveTriggered = false;
                     this.updateTemplateToDB(this.editorContent);
                      }
                    }
                .bind(this));
                }      
               // scope.checkFlow();
            /* -------- Template Name Validation -------- */
                    scope.view.txtBoxEditField.onEndEditing = function () {
                    var templateName = scope.view.txtBoxEditField.text.trim();
                    if (!templateName) {
                        scope.view.lblTemplateerror.isVisible = false;
                        scope.view.txtBoxEditField.skin="sknTxtBoxBgFFFFFFBdrD3D4D48px92939312pxBRIDIgital";
                        return;
                    }

                    if (templateName.length < 3 || templateName.length > 30) {
                        scope.view.lblTemplateerror.text =kony.i18n.getLocalizedString("i18n.BRI.TemplateError");
                        scope.view.lblTemplateerror.isVisible = true;
                        scope.view.txtBoxEditField.skin="sknTxtBoxError";                 
                    }else{
                      scope.view.lblTemplateerror.isVisible = false;
                      scope.view.txtBoxEditField.skin="sknTxtBoxBgFFFFFFBdrD3D4D48px92939312pxBRIDIgital";
                         
                    }
                    scope.validateTemplateConflict();
                    scope.validatefields();
                };
            /* -------- Description Validation -------- */
            scope.view.txtDescription.onEndEditing = function() {
                var description = scope.view.txtDescription.text.trim();
                if (!description) {
                    scope.view.lblDescriptionerrro.isVisible = false;
                    scope.view.txtDescription.skin="sknTxtBoxBgFFFFFFBdrD3D4D48px92939312pxBRIDIgital";
                    return;
                }
                if (description.length < 3 || description.length > 100) {
                    scope.view.lblDescriptionerrro.text =
                        kony.i18n.getLocalizedString("i18n.BRI.DescriptionError")
                    scope.view.lblDescriptionerrro.isVisible = true;
                    scope.view.txtDescription.skin="sknTxtBoxError";
                } else {
                    scope.view.lblDescriptionerrro.isVisible = false;
                 scope.view.txtDescription.skin="sknTxtBoxBgFFFFFFBdrD3D4D48px92939312pxBRIDIgital";
                }
                scope.validatefields();
            };
            scope.view.lsttemplatetype.onSelection = function() {
                var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                var flow=authPresenter.getCustomInfo("EMAIL_TEMPLATE");
                  if (flow.flow === "createTemplate") {

        var templates = authPresenter.getCustomInfo("get_EmailTemplate");
        var emailTemplates = templates.emailTemplate.emailtemplates;

        // selected type from listbox
        var selectedType = scope.view.lsttemplatetype.selectedKey;

        var templateExists = false;

        for (var i = 0; i < emailTemplates.length; i++) {
            if (emailTemplates[i].templateName === selectedType) {
                templateExists = true;
                break;
            }
        }

        if (templateExists) {
            // Show error
            scope.view.lblTemplateTypeError.isVisible=true;
            scope.view.lsttemplatetype.skin="lsterrorff0000";
            return;
        } else {
            scope.view.lblTemplateTypeError.isVisible=false;
            scope.view.lsttemplatetype.skin="lst929393normal";
        }
    }
                scope.validateTemplateConflict();
                scope.validatefields();
            };
            scope.view.txtDescription.onTextChange = function () {
                scope.validatefields();
            };
            scope.view.txtBoxEditField.onTextChange = function () {
                scope.validatefields();
            };
            scope.view.btnCancel.onClick = function() {
                var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                AuthPresenter.getEmailtemplate();
            };
            scope.view.imgTemplateName.onTouchEnd = function() {
                    scope.view.txtBoxEditField.setEnabled(true);
                },
           scope.view.imgDescriptionEdit.onTouchEnd = function() {
                    scope.view.txtDescription.setEnabled(true);
            },
            /*service call for the email tempalte*/
             scope.view.btnSave.onClick = function() {
                    var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                    var templateFlow = AuthPresenter.getCustomInfo("EMAIL_TEMPLATE");
                    var clientdetail = AuthPresenter.getCustomInfo("CLIENT_PROPERTIES");
                    var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                    if ((templateFlow && templateFlow.flow && templateFlow.flow === "createTemplate")||(templateFlow && templateFlow.flow && templateFlow.flow === "DuplicateTemplate")) {
                        scope.override = false
                        scope.saveTriggered=true;
                        scope.view.brwcontent.evaluateJavaScript("sendContentToParent();");              
                    } else if (templateFlow && templateFlow.flow && templateFlow.flow === "EditTemplate") {
                          scope.saveTriggered=true;
                          scope.view.brwcontent.evaluateJavaScript("sendContentToParent();");           
                      }
                     if (templateFlow && templateFlow.flow && templateFlow.flow === "PreviewTemplate") {
                                var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                                var clientdetail = authPresenter.getCustomInfo("CLIENT_PROPERTIES");
                                var param = {
                                    "templateName": templateFlow.rowData.templateName,
                                    "email": kony.mvc.MDAApplication.getSharedInstance().appContext.Email,
                                };
                             authPresenter.sendTestMail(param,scope.sendmailsuccessCallBack,scope.sendmailerrorCallBack);
                     }
                }
        },
        sendmailsuccessCallBack:function(data){
            var Response = data;
            var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            AuthPresenter.getEmailtemplate("SucessToast");
            kony.application.dismissLoadingScreen();

        },
        //Service call for create update 
        updateTemplateToDB:function(datea){
           var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var templateFlow = AuthPresenter.getCustomInfo("EMAIL_TEMPLATE");
            var clientdetail = AuthPresenter.getCustomInfo("CLIENT_PROPERTIES");
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController
            var templates = authPresenter.getCustomInfo("get_EmailTemplate");
            var emailTemplates = templates.emailTemplate.emailtemplates;
            var defaultTypeValue = "";
            var params;
            if (clientdetail && clientdetail["BRI_DEFAULT FOR"]) {
                var defaultForObj = JSON.parse(clientdetail["BRI_DEFAULT FOR"]);
                defaultTypeValue = defaultForObj["1"]; // 👈 gives "Web Application"
            }
            if (templateFlow.flow === "EditTemplate") {
                this.override = false;
                params = {
                    "templateName": this.view.lsttemplatetype.selectedKey,
                    "displayName": this.view.txtBoxEditField.text,
                    "subject": this.view.txtDescription.text,
                    "templateText": datea,
                    "id": templateFlow.rowData.id
                };
                AuthPresenter.updateEmailTemplate(params, this.successCallBack, this.errorCallBack);
            } else if (templateFlow.flow === "DuplicateTemplate" && this.override === false) {
                params = {
                    "templateName": this.view.lsttemplatetype.selectedKey,
                    "displayName": this.view.txtBoxEditField.text,
                    "subject": this.view.txtDescription.text,
                    "templateText": datea,
                    "senderEmail": clientdetail && clientdetail.BRI_EMAILID,
                    "senderName": clientdetail && clientdetail.BRI_SENDERNAME,
                    "companyId": kony.mvc.MDAApplication.getSharedInstance().appContext.companyId,
                    "DefaultType": defaultTypeValue,
                };
                var scope = this;
                var isTemplateExists = emailTemplates.some(function(item) {
                    if (item.templateName && item.templateName.trim() === params.templateName) {
                        scope.isTemplateExistsId = item.id;
                        return true;
                    }
                    return false;
                });
				if (isTemplateExists) {
					setTimeout(function () {
					scope.view.flxPopupContainer.isVisible = true;
					scope.view.forceLayout();
				}, 200);
                } else {
                    scope.override = false;
                    AuthPresenter.createEmailTemplate(params, this.successCallBack, this.errorCallBack);
                }
            } else if (this.override === true&&templateFlow.flow === "createTemplate") {
                params = {
                    "templateName": this.view.lsttemplatetype.selectedKey,
                    "displayName": this.view.txtBoxEditField.text,
                    "subject": this.view.txtDescription.text,
                    "templateText": this.template(),
                    "id": this.isTemplateExistsId
                };
                AuthPresenter.updateEmailTemplate(params, this.successCallBack, this.errorCallBack);
            } else if(this.override === true&&templateFlow.flow === "DuplicateTemplate")
			{
				params = {
                    "templateName": this.view.lsttemplatetype.selectedKey,
                    "displayName": this.view.txtBoxEditField.text,
                    "subject": this.view.txtDescription.text,
                    "templateText": datea,
                    "id": this.isTemplateExistsId
                };
                AuthPresenter.updateEmailTemplate(params, this.successCallBack, this.errorCallBack);
			}else if (templateFlow.flow === "createTemplate") {
                params = {
                    "templateName": this.view.lsttemplatetype.selectedKey,
                    "displayName": this.view.txtBoxEditField.text,
                    "subject": this.view.txtDescription.text,
                    "templateText": this.template(),
                    "senderEmail": clientdetail && clientdetail.BRI_EMAILID,
                    "senderName": clientdetail && clientdetail.BRI_SENDERNAME,
                    "companyId": kony.mvc.MDAApplication.getSharedInstance().appContext.companyId,
                    "DefaultType": defaultTypeValue,
                };
                var scope = this;
                var isTemplateExists = emailTemplates.some(function(item) {
                    if (item.templateName && item.templateName.trim() === params.templateName) {
                        scope.isTemplateExistsId = item.id;
                        return true;
                    }
                    return false;
                });
                     if (isTemplateExists) {
                                setTimeout(function () {
                scope.view.flxPopupContainer.isVisible = true;
                scope.view.forceLayout();
            }, 200);
                } else {
                    scope.override = false;
                    AuthPresenter.createEmailTemplate(params, this.successCallBack, this.errorCallBack);
                }
            }
        },
        sendmailerrorCallBack:function(err){
            this.showError();
            kony.application.dismissLoadingScreen();
        },  
         successCallBack:function(data){
            var Response = data;
            var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            AuthPresenter.getEmailtemplate("SucessToastTemplate");
            kony.application.dismissLoadingScreen();
        },
        errorCallBack:function(err){
            this.showError();
            kony.application.dismissLoadingScreen();
        }, 
        showError:function(){
       this.view.flxSuccessFailurePopup.isVisible = true;
      this.view.SuccessFailurePopup.lblpopupTitle.text =  kony.i18n.getLocalizedString("i18n.BRI.failure");
      this.view.SuccessFailurePopup.imgVerificationSuccess.src = "failureicon.png";
       this.view.SuccessFailurePopup.lblVerifySuccessDescription.text =  kony.i18n.getLocalizedString("i18n.BRI.serverFailureMessage");

        },
        /*validation for btn enable*/  
      validatefields: function() {
			var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var templateFlow = authPresenter.getCustomInfo("EMAIL_TEMPLATE");
            var templateName = this.view.txtBoxEditField.text.trim();
            var description = this.view.txtDescription.text.trim();
            var templateType = this.view.lsttemplatetype.selectedKey;
            if (templateFlow && (templateFlow.flow === "EditTemplate"||templateFlow.flow === "DuplicateTemplate")) {
                var html = this.editorContent || "";
                var content = "";
                // Create DOM from HTML
                var tempDiv = document.createElement("div");
                tempDiv.innerHTML = html;
                var whiteBox = tempDiv.querySelector("#userContentBox") || tempDiv.querySelector('div[style*="background-color:#ffffff"]')|| tempDiv.querySelector('div[style*="background-color:#fff"]');
                if (whiteBox) {
                    content = whiteBox.innerText || "";
                }
                // Clean text
                content = content.replace(/\u00A0/g, " ").replace(/\s+/g, " ").trim();
                var isContentValid = content.length >= 3&& content.length<=4000;
            }
            if (templateFlow && templateFlow.flow === "createTemplate") {
                var html = this.editorContent || "";
                var content = "";
                var tempDiv = document.createElement("div");
                tempDiv.innerHTML = html;
                // extract plain text
                content = tempDiv.innerText || tempDiv.textContent || "";
                // clean spaces
                content = content.replace(/\u00A0/g, " ").replace(/\s+/g, " ").trim();
                var isContentValid = content.length >= 3&& content.length<=4000;
            }
            var isTemplateNameValid = templateName.length >= 3 && templateName.length <= 30;
            var isDescriptionValid = description.length >= 3 && description.length <= 100;
            var isTemplateTypeValid = templateType && templateType !== "select";
            var enableButton = false;
            /* ---------- CREATE FLOW ---------- */
            if (templateFlow && templateFlow.flow === "createTemplate") {
                enableButton = isTemplateNameValid && isDescriptionValid && isTemplateTypeValid && isContentValid && !this.view.lblTemplateerror.isVisible && !this.view.lblDescriptionerrro.isVisible&&!this.view.lblTemplateTypeError.isVisible;
            }
            /* ---------- EDIT FLOW ---------- */
            else if (templateFlow &&( templateFlow.flow === "EditTemplate"||templateFlow.flow === "DuplicateTemplate") ){
                var isTemplateNameChanged = templateName !== this.initialTemplateName;
                var isDescriptionChanged = description !== this.initialDescription;
                // compare only white box text
                var cleanInitial = (this.initialEditorContent || "").replace(/\u00A0/g, " ").replace(/\s+/g, " ").trim();
                var cleanCurrent = (content || "").replace(/\u00A0/g, " ").replace(/\s+/g, " ").trim();
                var isContentChanged = (this.editorContent || "") !== (this.initialEditorHTML || "");
                var hasChanges = isTemplateNameChanged || isDescriptionChanged || isContentChanged;
                enableButton = isTemplateNameValid && isDescriptionValid && isTemplateTypeValid && isContentValid && hasChanges && !this.view.lblTemplateerror.isVisible && !this.view.lblDescriptionerrro.isVisible&&!this.view.lblTemplateTypeError.isVisible;
            }
            /* ---------- APPLY BUTTON STATE ---------- */
            if (enableButton) {
                this.view.btnSave.setEnabled(true);
                this.view.btnSave.skin = "sknBtnBg1078CARadius12pxF8F9F916px";
            } else {
                this.view.btnSave.setEnabled(false);
                this.view.btnSave.skin = "sknBtnDisabledeaebeb";
            }
        },   
         /*validation for error scenario*/
      validateTemplateConflict :function () {
    var scope=this;
    var templateName = this.view.txtBoxEditField.text.trim();
    var selectedType = this.view.lsttemplatetype.selectedKey;
    if (!templateName) {
        scope.view.lblTemplateerror.isVisible = false;
        scope.view.txtBoxEditField.skin="sknTxtBoxBgFFFFFFBdrD3D4D48px92939312pxBRIDIgital";
        return;
    }
  var authPresenter = kony.mvc.MDAApplication
        .getSharedInstance()
        .getModuleManager()
        .getModule("AuthModule")
        .presentationController;

    var templates = authPresenter.getCustomInfo("get_EmailTemplate");
    if (templates && templates.emailTemplate && templates.emailTemplate.emailtemplates) {
        var emailTemplates = templates.emailTemplate.emailtemplates;
        var conflict = emailTemplates.some(function (template) {
            return (
                template.displayName &&
                template.templateName &&
                template.displayName.toLowerCase() === templateName.toLowerCase() &&
                (
                    selectedType === "select" ||
                    template.templateName !== selectedType
                )
            );
        });
        if (conflict) {
            scope.view.lblTemplateerror.text =
               kony.i18n.getLocalizedString("i18n.BRI.DuplicateError")
            scope.view.lblTemplateerror.isVisible = true;
            scope.view.txtBoxEditField.skin="sknTxtBoxError";
            return;
        }
    }
 if (templateName.length < 3 || templateName.length > 30) {
                        scope.view.lblTemplateerror.text =kony.i18n.getLocalizedString("i18n.BRI.TemplateError");
                        scope.view.lblTemplateerror.isVisible = true;
                        scope.view.txtBoxEditField.skin="sknTxtBoxError";                 
                    }else{
                      scope.view.lblTemplateerror.isVisible = false;
                      scope.view.txtBoxEditField.skin="sknTxtBoxBgFFFFFFBdrD3D4D48px92939312pxBRIDIgital";
                         
                    }
},
 templatecontent: function () {
    return this.editorContent || "";
},
        /*templateType mapping to list*/
        setTemplateTypeMasterData: function() {
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var templates = authPresenter.getCustomInfo("EMAIL_TEMPLATETYPE");
			var emailTemplatestype=templates.templateType.templatetype;
            var masterData = [
                [ kony.i18n.getLocalizedString("i18n.BRI.select"), kony.i18n.getLocalizedString("i18n.BRI.Select Type")] // default placeholder
            ];
            if (emailTemplatestype && emailTemplatestype.length > 0) {
                emailTemplatestype.forEach(function(item) {
                    if (item.templatetype) {
                        masterData.push([
                            item.templatetype,
                            item.templatetype
                        ]);
                    }
                });
            }
            this.view.lsttemplatetype.masterData = masterData;
            this.view.lsttemplatetype.selectedKey = kony.i18n.getLocalizedString("i18n.BRI.select");
       
        },
        setPreviewData: function(data) {
            this.view.rxtTemplate.text = data.rowData.templateText;
            this.view.lblemailDetail.text = "To : " + data.rowData.senderEmail;
            this.view.lblSubject.text = data.rowData.lblTemplatevalue.text;
            this.view.btnSave.text = kony.i18n.getLocalizedString("i18n.BRI.Send Test Mail");
            this.view.btnCancel.text = kony.i18n.getLocalizedString("i18n.BRI.Back");
        },
        /*flow validation for email template-Preview,create,edit,Duplicate*/
        checkFlow: function() {
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var templateFlow = authPresenter.getCustomInfo("EMAIL_TEMPLATE");
            if (templateFlow && templateFlow.flow && templateFlow.flow === "PreviewTemplate") {
                this.view.flxPreviewTemplate.isVisible = true;
                this.view.flxCreatenewTemplate.isVisible = false;
                this.view.headingtop.lblUsersList.text = kony.i18n.getLocalizedString("i18n.BRI.Preview Template");
                this.view.lblHeading.text = kony.i18n.getLocalizedString("i18n.BRI.Preview Template");
                this.setPreviewData(templateFlow);
                this.view.btnSave.setEnabled(true);
                this.view.btnSave.skin = "sknBtnBg1078CARadius12pxF8F9F916px";
                this.view.flxTemplateContainer.isVisible=false;
                kony.application.dismissLoadingScreen();
            } else if (templateFlow && templateFlow.flow && templateFlow.flow === "createTemplate") {
                this.view.flxPreviewTemplate.isVisible = false;
                this.view.flxCreatenewTemplate.isVisible = true;
                this.view.headingtop.lblUsersList.text = kony.i18n.getLocalizedString("i18n.BRI.Add New Email Template");
                this.view.lblHeading.text = kony.i18n.getLocalizedString("i18n.BRI.Add New Email Template");
                this.view.btnSave.text = kony.i18n.getLocalizedString("i18n.BRI.save");
                this.view.btnCancel.text = kony.i18n.getLocalizedString("i18n.BRI.Cancel");
                this.view.txtBoxEditField.text = "";
                this.setTemplateTypeMasterData();
                this.view.txtDescription.text = "";
                this.view.txtcontent.text = "";
                this.view.lblTemplateerror.isVisible = false;
                this.view.lblDescriptionerrro.isVisible = false;
                this.view.imgTemplateName.isVisible = false;
                this.view.imgDescriptionEdit.isVisible = false;
                this.view.txtDescription.setEnabled(true);
                this.view.txtBoxEditField.setEnabled(true);
                this.view.btnSave.setEnabled(false);
                this.view.btnSave.skin = "sknBtnDisabledeaebeb";
                this.view.lsttemplatetype.setEnabled(true);
                this.view.lsttemplatetype.skin="lst929393normal";
                this.view.flxDropDownIcons.skin="sknFlxBgffffffNoBorder";
                this.view.flxTemplateContainer.isVisible=true;
                this.view.brwcontent.requestURLConfig = {
                    URL: "createtext.html",
                    requestMethod: constants.BROWSER_REQUEST_METHOD_GET
                };
             this.initialEditorContent = "";
            this.editorContent = "";
            this.editorEdited = false;
            this.validatefields();
                var self = this;
                setTimeout(function () {

    kony.print("Injecting default content into Create Template editor...");

    var initialContent = "";
    var safeHTML = initialContent.replace(/`/g, "\\`");

    // Inject editor content
    self.view.brwcontent.evaluateJavaScript(
        "setEditorContent(`" + safeHTML + "`);"
    );

    // 🔹 GET CLIENT PROPERTIES
    var authPresenter = kony.mvc.MDAApplication.getSharedInstance()
        .getModuleManager()
        .getModule("AuthModule")
        .presentationController;
    var clientdetail = authPresenter.getCustomInfo("CLIENT_PROPERTIES");
    var logoUrl = clientdetail.LOGO_URL || "";
    var footerText = clientdetail.FOOTER_TEXT || "";
    // 🔹 Inject logo + footer into browser HTML
    self.view.brwcontent.evaluateJavaScript(
        "setClientProperties('" + logoUrl + "', `" + footerText + "`);"
    );
}, 800);
 kony.application.dismissLoadingScreen();
                } else if (templateFlow && templateFlow.flow && templateFlow.flow === "EditTemplate") {
                this.view.flxPreviewTemplate.isVisible = false;
                this.view.flxCreatenewTemplate.isVisible = true;
               this.view.headingtop.lblUsersList.text = kony.i18n.getLocalizedString("i18n.BRI.Edit Email Template");
                this.view.lblHeading.text = kony.i18n.getLocalizedString("i18n.BRI.Edit Email Template");
                this.view.btnSave.text = kony.i18n.getLocalizedString("i18n.BRI.save");
                this.view.btnCancel.text = kony.i18n.getLocalizedString("i18n.BRI.Cancel");
                this.view.imgTemplateName.isVisible = true;
                this.view.imgDescriptionEdit.isVisible = true;
                this.view.lblTemplateerror.isVisible = false;
                this.view.lblDescriptionerrro.isVisible = false;
                this.view.txtDescription.setEnabled(false);
                this.view.txtBoxEditField.setEnabled(false);
                this.mapEditTemplate(templateFlow);
                this.view.lsttemplatetype.setEnabled(false);
                this.view.lsttemplatetype.skin="lstDisableone";
                this.view.flxDropDownIcons.skin="sknflxDisable";
                this.view.btnSave.setEnabled(false);
                this.view.btnSave.skin = "sknBtnDisabledeaebeb";
                this.view.flxTemplateContainer.isVisible=true;
            } else if (templateFlow && templateFlow.flow && templateFlow.flow === "DuplicateTemplate") {
                this.view.flxPreviewTemplate.isVisible = false;
                this.view.flxCreatenewTemplate.isVisible = true;
               this.view.headingtop.lblUsersList.text = kony.i18n.getLocalizedString("i18n.BRI.DuplicatedEmail Template-Edit");
                this.view.lblHeading.text = kony.i18n.getLocalizedString("i18n.BRI.DuplicatedEmail Template-Edit");
                this.view.btnSave.text = kony.i18n.getLocalizedString("i18n.BRI.save");
                this.view.btnCancel.text =  kony.i18n.getLocalizedString("i18n.BRI.Cancel");
                this.view.imgTemplateName.isVisible = true;
                this.view.imgDescriptionEdit.isVisible = true;
                this.view.lblTemplateerror.isVisible = false;
                this.view.lblDescriptionerrro.isVisible = false;
                this.view.txtDescription.setEnabled(false);
                this.view.txtBoxEditField.setEnabled(false);
                this.mapEditTemplate(templateFlow);
                this.view.lsttemplatetype.setEnabled(true);
                this.view.lsttemplatetype.skin="lst929393normal";
                this.view.flxDropDownIcons.skin="sknFlxBgffffffNoBorder";
                this.view.btnSave.setEnabled(false);
                this.view.btnSave.skin = "sknBtnDisabledeaebeb";
                this.view.flxTemplateContainer.isVisible=true;
            }
        },
       mapEditTemplate: function(data) {
            this.view.txtDescription.text = data.rowData.subject;
            this.view.txtBoxEditField.text = data.rowData.lblTemplatevalue.text;
            this.setTemplateTypeMasterData();
            this.view.lsttemplatetype.selectedKey = data.rowData.templateName;
            var htmlContent = data.rowData.templateText;
            // Load editor HTML file
            this.view.brwcontent.requestURLConfig = {
                URL: "richtext.html",
                requestMethod: constants.BROWSER_REQUEST_METHOD_GET
            };
            var self = this;
            setTimeout(function() {
                kony.print("Injecting Content into editor...");
                var safeHTML = htmlContent.replace(/`/g, "\\`");
                self.view.brwcontent.evaluateJavaScript("setEditorContent(`" + safeHTML + "`);");
                self.editorContent = htmlContent;
                var tempDiv = document.createElement("div");
                tempDiv.innerHTML = htmlContent;
                var whiteBox = tempDiv.querySelector("#userContentBox") || tempDiv.querySelector('div[style*="background-color:#ffffff"]');
                var text = whiteBox ? whiteBox.innerText : "";
                text = text.replace(/\u00A0/g, " ").replace(/\s+/g, " ").trim();
                self.initialEditorHTML = htmlContent;
                self.editorEdited = false;
                self.validatefields();
                kony.application.dismissLoadingScreen();
            }, 800);
            /* ---------- Store initial template fields ---------- */
            this.initialTemplateName = data.rowData.lblTemplatevalue.text;
            this.initialDescription = data.rowData.subject;
                },
  template: function() {

    var authPresenter = kony.mvc.MDAApplication.getSharedInstance()
        .getModuleManager()
        .getModule("AuthModule")
        .presentationController;

    var clientdetail = authPresenter.getCustomInfo("CLIENT_PROPERTIES") || {};

    var logoUrl = clientdetail.LOGO_URL || "";
    var footerText = clientdetail.FOOTER_TEXT || "";

    var userContent = this.editorContent;

    var template =
        "<div style='background-color:#ddeffc;padding:40px;'>" +

        // ===== HEADER =====
        "<div align='center' style='margin-bottom:25px;'>" +
        "<img style='width:200px;border:0;' " +
        "src='" + logoUrl + "' alt='Bank_logo'>" +
        "</div>" +

        // ===== WHITE CONTENT BOX =====
        "<div style='background-color:#ffffff;padding:30px;border-radius:12px;'>" +
        userContent +
        "</div>" +

        // ===== FOOTER =====
        "<div style='font-size:14px;color:#1078ca;text-align:center;margin-top:30px;'>" +
        footerText +
        "</div>" +

        "</div>";

    return template;
}
    }
});