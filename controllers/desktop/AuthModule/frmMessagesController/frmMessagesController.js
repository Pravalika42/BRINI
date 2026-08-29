define(["HamburgerMenuItem"], function (HamburgerMenuItem) {

    return {

        // Controller-level reference to the AuthModule presentation controller
        authPresenter: null,

        /* ===================== HELPERS ===================== */

        // Registers preShow lifecycle hook and forces layout on navigate
        onNavigate: function () {
            try {
                this.view.preShow = this.preShow;
                this.view.forceLayout();
            } catch (error) {
                kony.print("Error in onNavigate: " + error.message);
            }
        },

        // Calls setHeader to highlight the active hamburger menu item
        formPreShow: function () {
            try {
                this.setHeader();
            } catch (error) {
                kony.print("Error in formPreShow: " + error.message);
            }
        },

        // Highlights the Compose Message item in the hamburger menu
        setHeader: function () {
            try {
                this.view.hamburger.menuToBeHighlight({
                    "parentId": "Messages",
                    "childId": "compose Message"
                });
            } catch (error) {
                kony.print("Error in setHeader: " + error.message);
            }
        },

        // Initialises authPresenter, hides the popup and triggers category fetch
        preShow: function () {
            try {
                this.formPreShow();
                this.authPresenter = kony.mvc.MDAApplication.getSharedInstance()
                    .getModuleManager()
                    .getModule("AuthModule")
                    .presentationController;
                this.view.flxConfirmPopup.isVisible = false;
                this.getCategoryList();
            } catch (error) {
                kony.print("Error in preShow: " + error.message);
            }
        },

        /* ===================== CATEGORY ===================== */

        // Fetches the list of message categories from the server
        getCategoryList: function () {
            try {
                var AuthPresenter = this.authPresenter;
                AuthPresenter.Category({}, this.CategorysuccessCallBack.bind(this), this.getCategoryListError.bind(this));
            } catch (error) {
                kony.print("Error in getCategoryList: " + error.message);
            }
        },

        // Stores fetched categories, updates the compose widget and opens the compose box
        CategorysuccessCallBack: function (data) {
            try {
                var AuthPresenter = this.authPresenter;
                this.category = data;
                this.view.composeMessage.showCategory(this.category.MessageCategory);
                AuthPresenter.setCustomInfo("getMessageCategory", this.category.MessageCategory);
                this.openCompose();
            } catch (error) {
                kony.print("Error in successCallBack: " + error.message);
            }
        },

        // Logs category fetch error to the console
        getCategoryListError: function (error) {
            try {
                var scope = this;
                kony.print("Category fetch error: " + JSON.stringify(error));
                this.view.flxConfirmPopup.isVisible = true;
                this.view.ErrorMessage.btnOk.onClick = function () {
                    scope.view.flxConfirmPopup.isVisible = false;
                    var previousForm = kony.application.getPreviousForm().id;
                    var navObj = new kony.mvc.Navigation(previousForm);
                    navObj.navigate();
                };
                kony.application.dismissLoadingScreen();
            } catch (err) {
                kony.print("Error in getCategoryListError: " + err.message);
            }
        },

        /* ===================== COMPOSE ===================== */

        // Shows the compose component and binds send, category and close handlers
        openCompose: function () {
            try {
                this.view.composeMessage.isVisible = true;
                this.view.composeMessage.preshow();
                this.view.composeMessage.isReplyMode = false;
                this.view.composeMessage.btnsend.onClick = this.sendSecureMessageCompose.bind(this);
                this.view.composeMessage.flxAccount.onClick = this.openCategory.bind(this);
                this.view.composeMessage.imgClose.onTouchEnd = this.closeCompose.bind(this);
                this.view.composeMessage.btnCancel.onClick = this.closeCompose.bind(this);
                kony.application.dismissLoadingScreen();
            } catch (error) {
                kony.print("Error in openCompose: " + error.message);
            }
        },

        // Opens the category dropdown and binds the row selection handler
        openCategory: function () {
            try {
                this.view.composeMessage.showCategory(this.category ? this.category.MessageCategory : undefined);
                this.view.composeMessage.segAccount.onRowClick = this.view.composeMessage.onRowChanges;
            } catch (error) {
                kony.print("Error in openCategory: " + error.message);
            }
        },

        // Builds and sends the compose message payload with Base64-encoded content
        sendSecureMessageCompose: function () {
            try {
                var AuthPresenter = this.authPresenter;
                var subject = this.view.composeMessage.txtTransfer.text;
                var content = this.view.composeMessage.txtAreaDetails.text;
                var category = this.view.composeMessage.lblSelectedAccount.text;
                var userId = this.view.composeMessage.txtUserId.text;
                var categoryId = "";
                var data = AuthPresenter.getCustomInfo("getMessageCategory");
                var userInfo = AuthPresenter.getCustomInfo("userinfo");
                var companyId = userInfo && userInfo.companyid ? userInfo.companyid : "";
                var fileobject = AuthPresenter.getCustomInfo("Fileobject");

                // Match selected category label to its ID
                category = category ? category.trim().toLowerCase() : "";
                if (data && data.length > 0) {
                    data.forEach(function (item) {
                        if (item.categoryName && item.categoryName.toLowerCase() === category) {
                            categoryId = item.categoryId;
                        }
                    });
                }

                var params = {
                    branchId: "",
                    subject: subject,
                    userId: userId,
                    companyId: companyId,
                    isDeleted: "0",
                    createdby: userId,
                    customerId: "",
                    categoryId: categoryId,
                    message: content ? this.encodeToBase64(content) : "",
                    hasAttachment: fileobject && fileobject.length > 0 ? "1" : "0"
                };

                AuthPresenter.setComposeMail(params, this.composeMessageSuccess.bind(this), this.composeMessageError.bind(this));
            } catch (error) {
                kony.print("Error in sendSecureMessageCompose: " + error.message);
            }
        },

        // Clears compose fields after a successful message send
        composeMessageSuccess: function () {
            try {
                this.view.composeMessage.lblSelectedAccount.text = "";
                this.view.composeMessage.txtAreaDetails.text = "";
                this.view.composeMessage.txtTransfer.text = "";
                this.view.composeMessage.txtUserId.text = "";
                kony.application.dismissLoadingScreen();
            } catch (error) {
                kony.print("Error in composeMessageSuccess: " + error.message);
            }
        },

        // Shows an error popup on message send failure
        composeMessageError: function (error) {
            try {
                var scope = this;
                this.view.flxConfirmPopup.isVisible = true;
                this.view.ErrorMessage.lblErrorDescription.text = kony.i18n.getLocalizedString("i18n.BRI.SendMessageError");
                this.view.ErrorMessage.btnOk.onClick = function () {
                    scope.view.flxConfirmPopup.isVisible = false;
                    var previousForm = kony.application.getPreviousForm().id;
                    var navObj = new kony.mvc.Navigation(previousForm);
                    navObj.navigate();
                };
                kony.application.dismissLoadingScreen();
            } catch (err) {
                kony.print("Error in composeMessageError: " + err.message);
            }
        },

        // Closes the compose box, showing a confirmation popup if there is unsaved input or attachments
        closeCompose: function () {
            try {
                var scope = this;
                var AuthPresenter = this.authPresenter;
                var isInputted = this.view.composeMessage.txtTransfer.text.trim() !== "" ||
                    this.view.composeMessage.txtAreaDetails.text.trim() !== "" ||
                    this.view.composeMessage.txtUserId.text.trim() !== "" ||
                    this.view.composeMessage.lblSelectedAccount.text.trim() !== kony.i18n.getLocalizedString("i18n.BRI.selectcategory");
                var fileobject = AuthPresenter.getCustomInfo("Fileobject");
                var isFileAdded = fileobject && fileobject.length > 0;

                if (isInputted || isFileAdded) {
                    this.view.confirmationNewPopup.isVisible = true;
                    this.view.confirmationNewPopup.lblDescription.text = kony.i18n.getLocalizedString("i18n.BRI.MessageCancel");
                    this.view.confirmationNewPopup.btnCancel.onClick = function () {
                        scope.view.confirmationNewPopup.isVisible = false;
                    };
                    this.view.confirmationNewPopup.btnYes.onClick = function () {
                        scope.view.confirmationNewPopup.isVisible = false;
                        scope.navigateToPreviousForm();
                    };
                } else {
                    this.navigateToPreviousForm();
                }
            } catch (error) {
                kony.print("Error in closeCompose: " + error.message);
            }
        },

        /* ===================== UTILITY HELPERS ===================== */

        // Navigates back to the previous form, logs a warning if none is found
        navigateToPreviousForm: function () {
            try {
                var previousForm = kony.application.getPreviousForm().id;
                if (previousForm) {
                    var formToNavigate = new kony.mvc.Navigation(previousForm);
                    formToNavigate.navigate();
                } else {
                    kony.print("No previous form found.");
                }
            } catch (error) {
                kony.print("Error in navigateToPreviousForm: " + error.message);
            }
        },

        // Safely encodes a UTF-8 string to Base64 without using the deprecated unescape()
        encodeToBase64: function (str) {
            try {
                return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/gi, function (match, p1) {
                    return String.fromCharCode(parseInt(p1, 16));
                }));
            } catch (error) {
                kony.print("Error in encodeToBase64: " + error.message);
                return "";
            }
        }
    };
});