define(function() {
    return {
        pageSize: 10,
        updatedData: [],
        indexRecord: {
            sectionIndex: "",
            rowIndex: ""
        },
		
        isPaginationInitialized: false,
        /*Response of service stored globally*/
        onNavigate: function(navData) {
            if (navData && navData.emailTemplate) {
        var emailTemplates = navData.emailTemplate.emailtemplates || [];
        this.updatedData = emailTemplates;        }
        if(navData&&navData.ErroremailTemplate){
            this.showError();
        }
        if(navData&&(navData.SucessToast||navData.SucessToastTemplate)){
            this.sendMailsuccessCallBack(navData);
        }
        
        },
        /* Preshow - Action functionality handled*/
        preShow: function() {
            var scope=this;
            var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
			this.isDesktopWebApp =  AuthPresenter.isDesktopWeb();
            var clientdetail = AuthPresenter.getCustomInfo("CLIENT_PROPERTIES");
            this.pageSize=clientdetail && clientdetail.PAGE_SIZE,
            this.view.flxPopup.setVisibility(false);
            this.view.flxToasteMsg.isVisible=false;
            this.view.imgcross.onTouchEnd=  function() {
                scope.view.flxToasteMsg.isVisible=false;
            };
            if (!this.isPaginationInitialized) {
                this.view.pagination.init(
                    scope.view.pagination,
                    scope.segEmailTemplate.bind(this),
                    scope.pageSize
                );
                scope.isPaginationInitialized = true;
            }

            if (this.updatedData.length > this.pageSize) {
                scope.view.pagination.setData(scope.updatedData);
                scope.view.flxPagination.setVisibility(true);
            } else {
                scope.segEmailTemplate(scope.updatedData);
                scope.view.flxPagination.setVisibility(false);
            }
            this.view.headingtop.lblEdit.onTouchEnd = function() {
                var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                var navData = {
                    "flow": "createTemplate"
                };
                authPresenter.setCustomInfo("EMAIL_TEMPLATE", navData);
                 var record=authPresenter.getCustomInfo("EMAIL_TEMPLATETYPE");
                 if(record){
                    kony.application.showLoadingScreen();
                    authPresenter.navigateTo("frmCreateTemplate");
                 }else{
                    authPresenter.gettemplateType();
                 }
            }
            this.view.headingtop.imgAdd.onTouchEnd = function() {
                var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                var navData = {
                    "flow": "createTemplate"
                };
                authPresenter.setCustomInfo("EMAIL_TEMPLATE", navData);
                var record=authPresenter.getCustomInfo("EMAIL_TEMPLATETYPE");
                 if(record){
                    kony.application.showLoadingScreen();
                    authPresenter.navigateTo("frmCreateTemplate");
                 }else{
                    authPresenter.gettemplateType();
                 }
            }
            this.view.popup.flxEdit.onClick = this.editTemplate.bind(this);
            this.view.popup.flxPreview.onClick = this.previewTemplate.bind(this);
            this.view.popup.flxSendtestmail.onClick = this.sendTestMail.bind(this);
            this.view.popup.flxDuplicate.onClick = this.duplicateTemplate.bind(this);
            this.view.popup.flxDelete.onClick = this.deleteTemplate.bind(this);
            this.view.confirmationPopup.btnCancel.onClick=function(){
                scope.view.flxPopupContainer.isVisible=false;
             }
              this.view.confirmationPopup.btnYes.onClick=function(){
                var seg = scope.view.segTemplate;
            var sectionIndex = scope.indexRecord.sectionIndex;
            var rowIndex = scope.indexRecord.rowIndex;
            var rowData = scope.isDesktopWebApp ? seg.data[sectionIndex][1][rowIndex] : seg.data[rowIndex];
             var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var params={ 
                "id":rowData.id,     
            }
             var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                var navData = {
                    "flow": "deleteTemplate"
                };
                authPresenter.setCustomInfo("EMAIL_TEMPLATE", navData);
             authPresenter.deleteEmailTemplate(params,scope.onSuccessCallBack,scope.onErrorCallBack); 
             scope.view.flxPopupContainer.isVisible=false;
             }
             this.view.confirmationPopup.imgClose.onTouchEnd=function(){
                  scope.view.flxPopupContainer.isVisible=false;
             }
             this.setHeader();
             this.view.SuccessFailurePopup.btnResendLink.onClick = this.closeFailurePopup;
        },
        /*Failure call back popup*/
        closeFailurePopup:function(){
        this.view.flxSuccessFailurePopup.isVisible = false;
        },
         /*delete template popup visible on*/
        deleteTemplate: function() {
            this.view.flxPopup.isVisible = false;
            this.view.flxPopupContainer.isVisible=true;
        },
		/*duplicate Template data passing to create screen*/
        duplicateTemplate: function() {
            this.view.flxPopup.isVisible = false;
            var seg = this.view.segTemplate;
            var sectionIndex = this.indexRecord.sectionIndex;
            var rowIndex = this.indexRecord.rowIndex;
            var rowData = this.isDesktopWebApp ? seg.data[sectionIndex][1][rowIndex] : seg.data[rowIndex];
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var navData = {
                "rowData": rowData,
                "flow": "DuplicateTemplate"
            };
            authPresenter.setCustomInfo("EMAIL_TEMPLATE", navData);
             var record=authPresenter.getCustomInfo("EMAIL_TEMPLATETYPE");
                 if(record){
                    kony.application.showLoadingScreen();
                    authPresenter.navigateTo("frmCreateTemplate");
                 }else{
                    authPresenter.gettemplateType();
                 }
        },
		/*send test mail function*/
        sendTestMail: function() {
            this.view.flxPopup.isVisible = false;
            var seg = this.view.segTemplate;
            var sectionIndex = this.indexRecord.sectionIndex;
            var rowIndex = this.indexRecord.rowIndex;
            var rowData = this.isDesktopWebApp ? seg.data[sectionIndex][1][rowIndex] : seg.data[rowIndex];
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
             var clientdetail = authPresenter.getCustomInfo("CLIENT_PROPERTIES");
            var param = {
                "templateName": rowData.templateName,
                "email":"madhu.kanagaraj@aspiresys.com"
               // "email": kony.mvc.MDAApplication.getSharedInstance().appContext.Email,
            };
            authPresenter.sendTestMail(param,this.sendMailsuccessCallBack,this.sendMailerrorCallBack);
        },
          /*success call back of mail service*/
       sendMailsuccessCallBack: function(data) {
            var Response = data;
            var scope=this;
            this.view.flxToasteMsg.isVisible = true;
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var flow=authPresenter.getCustomInfo("EMAIL_TEMPLATE");
            if(data.SucessToast){
                this.view.lblTostMsg.text= kony.i18n.getLocalizedString("i18n.BRI.toastMsg");
            }else if (data.SucessToastTemplate){
                if(flow.flow==="createTemplate"){
              this.view.lblTostMsg.text= kony.i18n.getLocalizedString("i18n.BRI.toastMsgcreate");
                }
              else if(flow.flow==="EditTemplate"){
          this.view.lblTostMsg.text= kony.i18n.getLocalizedString("i18n.BRI.toastMsgEdit");
              }else if (flow.flow==="DuplicateTemplate"){
           this.view.lblTostMsg.text= kony.i18n.getLocalizedString("i18n.BRI.toastMsgduplicate");
              }else if (flow.flow==="deleteTemplate"){
           this.view.lblTostMsg.text= kony.i18n.getLocalizedString("i18n.BRI.toastMsgdelete");
              }
            }
            setTimeout(function(){
                scope.view.flxToasteMsg.isVisible = false;
                scope.view.forceLayout();
            }.bind(this), 5000);
            kony.application.dismissLoadingScreen();
           },
            /*Error call back of mail service*/
        sendMailerrorCallBack:function(err){
            this.showError();
            kony.application.dismissLoadingScreen();
        },
        /*success call back of create, update services*/
        onSuccessCallBack:function(data){
            var Response = data;
            var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            AuthPresenter.getEmailtemplate();
           // kony.application.dismissLoadingScreen();
        },
         /*Error call back of create, update services*/
        onErrorCallBack:function(err){
            kony.print("Error in sendTestMail " + JSON.stringify(err));
            this.showError();
            kony.application.dismissLoadingScreen();
        },
        /*Error popup handle*/
        showError: function(){
        this.view.flxSuccessFailurePopup.isVisible = true;
        this.view.SuccessFailurePopup.lblpopupTitle.text =  kony.i18n.getLocalizedString("i18n.BRI.failure");
        this.view.SuccessFailurePopup.imgVerificationSuccess.src = "failureicon.png";
        this.view.SuccessFailurePopup.lblVerifySuccessDescription.text =  kony.i18n.getLocalizedString("i18n.BRI.serverFailureMessage");
         },
        /*preview template  data passing to preview screen*/
        previewTemplate: function() {
            this.view.flxPopup.isVisible = false;
            var seg = this.view.segTemplate;
            var sectionIndex = this.indexRecord.sectionIndex;
            var rowIndex = this.indexRecord.rowIndex;
            // Get row data
            var rowData = this.isDesktopWebApp ? seg.data[sectionIndex][1][rowIndex] : seg.data[rowIndex];
            // Call Auth Presenter   
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var navData = {
                "rowData": rowData,
                "flow": "PreviewTemplate"
            };
            kony.application.showLoadingScreen();
            authPresenter.setCustomInfo("EMAIL_TEMPLATE", navData);
            authPresenter.navigateTo("frmCreateTemplate");
        },
		/*edit template navigation*/
        editTemplate: function() {
            this.view.flxPopup.isVisible = false;
            var seg = this.view.segTemplate;
            var sectionIndex = this.indexRecord.sectionIndex;
            var rowIndex = this.indexRecord.rowIndex;
            var rowData = this.isDesktopWebApp ? seg.data[sectionIndex][1][rowIndex] : seg.data[rowIndex];
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            var navData = {
                "rowData": rowData,
                "flow": "EditTemplate"
            };
            authPresenter.setCustomInfo("EMAIL_TEMPLATE", navData);
             var record=authPresenter.getCustomInfo("EMAIL_TEMPLATETYPE");
                 if(record){
                    kony.application.showLoadingScreen();
                    authPresenter.navigateTo("frmCreateTemplate");
                 }else{
                    authPresenter.gettemplateType();
                 }
        },
        /*initialization of preshow*/
        init: function() {
            this.view.preShow = this.preShow;
        },

        setHeader: function() {
            this.view.hamburger.menuToBeHighlight({
                parentId: "Email Template",
                childId: ""
            });
        this.view.headerComponent.imgHamburgerIcon.onTouchEnd = this.setHamburger;
        },
 setHamburger: function(){
        this.view.flxLeft.isVisible = this.view.flxLeft.isVisible ? false : true;
       },

/* mapping for email template records*/
        segEmailTemplate: function(paginatedData, currentPage, totalPages) {
            var scope = this;
            var data = paginatedData || [];
            this.view.segTemplate.rowTemplate = this.isDesktopWebApp? "flxEmailRowTemplate":"flxEmailMobileDetails";
            this.view.segTemplate.widgetDataMap = {
                lblTemplatevalue: "lblTemplatevalue",
                lblcreatedvalue: "lblcreatedvalue",
                lblDefaultvalue: "lblDefaultvalue",
                flxAction: "flxAction",
                templateText: "templateText",
                id: "id",
                lblAction:"lblAction",
                lblDefault:"lblDefault",
                lblcreated:"lblcreated",
                lblTemplateName:"lblTemplateName"
            };

            var rowData = [];
            this.currentSection = null;
            this.currentRow = null;
            var authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            for (var i = 0; i < data.length; i++) {
                if (!data[i].templateName) continue;

                rowData.push({
                    lblTemplatevalue: {
                        text: data[i].displayName || "-"
                    },
                    lblcreatedvalue: {
                        text: authPresenter.formatModifiedTs(data[i].modifiedTs) || "-"
                    },
                    lblDefaultvalue: {
                        text: data[i].defaultType || "-"
                    },
                    templateText: data[i].templateText,
                    id: data[i].id,
                    senderEmail: data[i].senderEmail,
                    subject: data[i].subject,
                    senderName: data[i].senderName,
                    templateName:data[i].templateName,
                    flxAction: {
                        onClick: function(eventobject, context) {
                            var seg = scope.view.segTemplate;
                            var sectionIndex = context.sectionIndex;
                            var rowIndex = context.rowIndex;
                            var segData = scope.isDesktopWebApp? seg.data[sectionIndex][1] : seg.data[sectionIndex];
                            // current visibility
                            scope.indexRecord.rowIndex = rowIndex;
                            scope.indexRecord.sectionIndex = sectionIndex;
                            var baseHeight = 0; // First section height
                            var extraHeight = scope.isDesktopWebApp? 60 : 178; // Additional height per next section
                            var calculatedHeight = baseHeight + (rowIndex * extraHeight);
                            if (scope.currentSection === sectionIndex &&
                                scope.currentRow === rowIndex &&
                                scope.view.flxPopup.isVisible) {
                                scope.view.flxPopup.isVisible = false;
                                scope.currentSection = null;
                                scope.currentRow = null;
                            } else {
                                // Different row clicked → show popup
                                scope.view.popup.flxPopup.top = calculatedHeight + "dp";
                                scope.view.flxPopup.isVisible = true;
                                scope.currentSection = sectionIndex;
                                scope.currentRow = rowIndex;
                            }
							if(scope.isDesktopWebApp) {
								seg.setSectionAt(
                                [seg.data[sectionIndex][0], segData], sectionIndex);
							}
                            scope.view.forceLayout();
                        },
                        isVisible: true
                    }
                });
            }

            
       if (scope.isDesktopWebApp) {

    // DESKTOP → SECTIONED SEGMENT (with header)
    var header = {
        lblTemplateName: { text:  kony.i18n.getLocalizedString("i18n.BRI.Template Name") },
        lblcreated: { text:  kony.i18n.getLocalizedString("i18n.BRI.Last  Edited") },
        lblDefault: { text:  kony.i18n.getLocalizedString("i18n.BRI.Default For") },
        lblAction: { text:  kony.i18n.getLocalizedString("i18n.BRI.Actions") },
        template: "flxEmailHeader"
    };

    this.view.segTemplate.setData([
        [header, rowData]
    ]);

} else {

    // MOBILE → NON-SECTIONED SEGMENT (NO HEADER AT ALL)
    this.view.segTemplate.setData(rowData);
}
            this.view.flxNoEmail.isVisible = rowData.length === 0;
            this.view.flxAddContainer.isVisible = rowData.length > 0;
        }
    }

});