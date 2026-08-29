define(["HamburgerMenuItem"], function (HamburgerMenuItem) {

    return {
        pageSize: 0,
        allMessageData: [],
        overviewMsgs: [],
        filteredMessages: [],
        currentPageIndex: 1,
        selectedPreviewMsg: null,
        Categories: [],
        state: {
            isFilter: false,
            currentFilter: 0,
            currentPage: 1
        },
        back: "",
        updatedData: [],
        filterData: [],
        ClientProperties: "",
        authPresenter: null,


        // Registers preShow, postShow and breakpoint lifecycle hooks on navigate
        onNavigate: function () {
            try {
                this.view.preShow = this.preShow;
                this.view.postShow = this.postShow;
                this.view.onBreakpointChange = this.onBreakpointChange.bind(this);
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

        // Highlights the Inbox item in the hamburger menu
        setHeader: function () {
            try {
                this.view.hamburger.menuToBeHighlight({
                    "parentId": "Messages",
                    "childId": "Inbox"
                });
            } catch (error) {
                kony.print("Error in setHeader: " + error.message);
            }
        },

        // Initialises the form, resets visibility and triggers category or message fetch
        preShow: function () {
            try {
                this.formPreShow();
                this.authPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                this.ClientProperties = this.authPresenter.getCustomInfo("CLIENT_PROPERTIES");
                this.pageSize = this.ClientProperties.PAGE_SIZE;
                this.view.flxComposePopup.isVisible = false;
                this.view.flxReplyMessageContainer.isVisible = false;
                this.view.flxInarContainer.isVisible = true;
                this.view.flxComposeReplyBox.isVisible = false;
                this.view.flxMessageListHeader.isVisible = true;
                this.view.flxMessageList.isVisible = false;
                this.Categories = this.authPresenter.getCustomInfo("getMessageCategory") || [];
                if (!this.Categories || this.Categories.length === 0) {
                    this.getCategoryList();
                } else {
                    this.getMessageData();
                }
            } catch (error) {
                kony.print("Error in preShow: " + error.message);
            }
        },

        // Binds hamburger toggle, reload, dropdown and row click handlers after form renders
        postShow: function () {
            try {
                var scope = this;
                this.view.headerComponent.imgHamburgerIcon.onTouchEnd = function () {
                    scope.view.flxLeft.isVisible = !scope.view.flxLeft.isVisible;
                };
                this.view.messageList.flxReload.onTouchEnd = function () {
                    scope.getMessageData();
                };
                this.view.messageList.imgDown.onTouchEnd = this.openDropDown.bind(this);
                this.view.segMessageList.onRowClick = function (seg, sec, row) {
                    var msg = scope.overviewMsgs[row];
                    if (!msg) return;
                    scope.selectedPreviewMsg = msg;
                    if (msg.isReadByBank === "false") {
                        scope.markMessageAsRead(msg.messageDetailId);
                        scope.back = "update";
                    } else {
                        scope.back = "close";
                    }
                    scope.saveInboxViewState();
                    scope.getEntireThread(msg.messageId);
                };
            } catch (error) {
                kony.print("Error in postShow: " + error.message);
            }
        },

        /* ===================== FETCH PREVIEW ===================== */

        // Fetches inbox preview messages for the current company
        getMessageData: function () {
            try {
                var userInfo = this.authPresenter.getCustomInfo("userinfo");
                var companyId = userInfo && userInfo.companyid ? userInfo.companyid : "";
                var params = { companyId: companyId };
                this.authPresenter.inboxPreview(params, this.successCallbackFetchInbox.bind(this), this.errorCallbackFetchInbox.bind(this));
            } catch (error) {
                kony.print("Error in getMessageData: " + error.message);
            }
        },

        // Stores inbox response and applies any saved filter or pagination state
        successCallbackFetchInbox: function (response) {
            try {
                this.overviewMsgs = response.MessageCategory || [];
                this.updatedData = this.overviewMsgs;
                this.filteredMessages = this.overviewMsgs;
                if (this.overviewMsgs.length === 0) {
                    this.emptyResponse();
                    return;
                }
                this.applySavedFilterState();
            } catch (error) {
                kony.print("Error in successCallbackFetchInbox: " + error.message);
            }
        },

        // Fetches the list of message categories from the server
        getCategoryList: function () {
            try {
                this.authPresenter.Category({}, this.categorySuccessCallback.bind(this), this.categoryErrorCallback.bind(this));
            } catch (error) {
                kony.print("Error in getCategoryList: " + error.message);
                this.getMessageData();
            }
        },

        // Stores fetched categories in custom info and proceeds to load messages
        categorySuccessCallback: function (response) {
            try {
                if (response && response.MessageCategory) {
                    this.Categories = response.MessageCategory;
                    this.authPresenter.setCustomInfo("getMessageCategory", response.MessageCategory);
                } else {
                    kony.print("Invalid category response format");
                    this.Categories = [];
                }
                this.getMessageData();
            } catch (error) {
                kony.print("Error in categorySuccessCallback: " + error.message);
                this.Categories = [];
                this.getMessageData();
            }
        },

        // Falls back to empty categories and proceeds to load messages on category fetch failure
        categoryErrorCallback: function (error) {
            try {
                kony.print("Category List Error: " + JSON.stringify(error));
                this.Categories = [];
                this.getMessageData();
            } catch (err) {
                kony.print("Error in categoryErrorCallback: " + err.message);
            }
        },

        // Restores saved filter and page state then initialises pagination with message data
        applySavedFilterState: function () {
            try {
                var savedFilter = this.authPresenter.getCustomInfo("currentFilter");
                var savedPage = this.authPresenter.getCustomInfo("currentPage");
                this.view.pagination.init(
                    this.view.pagination,
                    this.onGetMessagesSuccess.bind(this),
                    this.pageSize
                );
                if (savedFilter !== null && savedFilter !== undefined) {
                    this.state.isFilter = true;
                    this.state.currentFilter = savedFilter;
                    this.filterData = this.applyFilter(savedFilter, this.updatedData);
                    this.view.pagination.setData(this.filterData);
                } else {
                    this.view.pagination.setData(this.updatedData);
                }
                if (savedPage) {
                    this.view.pagination.currentPage = savedPage;
                }
            } catch (error) {
                kony.print("Error in applySavedFilterState: " + error.message);
            }
        },

        // Shows an error popup and clears the message list on inbox fetch failure
        errorCallbackFetchInbox: function () {
            try {
                var scope = this;
                this.view.flxConfirmPopup.isVisible = true;
                this.view.ErrorMessage.lblErrorDescription.text = kony.i18n.getLocalizedString("i18n.BRI.ServerRequestFailed");
                this.view.ErrorMessage.btnOk.onClick = function () {
                    scope.view.flxConfirmPopup.isVisible = false;
                    scope.view.segMessageList.setData([]);
                    scope.view.flxNoMessageContainer.isVisible = true;
                    scope.view.flxTopContainer.isVisible = false;
                };
                kony.application.dismissLoadingScreen();
            } catch (error) {
                kony.print("Error in errorCallbackFetchInbox: " + error.message);
            }
        },

        /* ===================== PAGINATION RENDER ===================== */

        // Renders the current page of messages into the segment with correct template and widget map
        onGetMessagesSuccess: function (pageData, currentPage, totalPages) {
            try {
                var scope = this;
                this.currentPageIndex = currentPage;
                this.overviewMsgs = pageData;
                var segData = [];
                this.view.flxMessageList.isVisible = false;
                this.view.flxMessageListHeader.isVisible = true;
                var isMobile = kony.application.getCurrentBreakpoint() <= 1024;

                if (isMobile) {
                    this.view.flxTopContainer.isVisible = false;
                    this.view.flxSepraterLine.isVisible = false;
                    this.view.segMessageList.rowTemplate = "flxDraftMessageRowMobileTemplate";
                } else {
                    this.view.flxTopContainer.isVisible = true;
                    this.view.flxSepraterLine.isVisible = true;
                    this.view.segMessageList.rowTemplate = "flxDraftMessage";
                }

                this.view.segMessageList.widgetDataMap = isMobile
                    ? {
                        lblUserID: "lblRequestID",
                        lblFullName: "lblUserId",
                        lblPhoneNumber: "lblCustomerName",
                        lblEmailId: "lblTransfer",
                        lblUserRole: "lblCategory",
                        lblDaye: "lblDaye",
                        lblTimeing: "lblTimeing",
                        lblTime: "lblTime",
                        flxTransactions: "flxMain"
                    }
                    : {
                        lblTransfer: "lblTransfer",
                        lblRequestID: "lblRequestID",
                        lblTimeing: "lblTimeing",
                        lblTime: "lblTime",
                        lblDaye: "lblDaye",
                        flxMain: "flxMain",
                        lblUserId: "lblUserId",
                        lblCustomerName: "lblCustomerName",
                        lblCategory: "lblCategory"
                    };

                for (var i = 0; i < this.overviewMsgs.length; i++) {
                    var msg = this.overviewMsgs[i];
                    var categoryName = scope.getCategoryName(msg.categoryId);
                    var isRead = msg.isReadByBank !== "false";
                    var appliedSkin = isRead ? "sknLbl848484BTSemibold12px" : "sknLbl292929Bold12px";

                    segData.push({
                        lblTransfer: {
                            text: scope.truncateText(msg.subject, 15),
                            skin: appliedSkin
                        },
                        lblTimeing: "",
                        lblTime: "",
                        lblDaye: {
                            text: scope.authPresenter.formatDateTimeForPreview(msg.modifiedTs),
                            skin: appliedSkin
                        },
                        lblRequestID: {
                            text: msg.messageId,
                            skin: appliedSkin
                        },
                        lblUserId: {
                            text: msg.createdby,
                            skin: appliedSkin
                        },
                        lblCustomerName: {
                            text: msg.createdByName || " ",
                            skin: appliedSkin
                        },
                        lblCategory: {
                            text: categoryName,
                            skin: appliedSkin
                        },
                        messageId: msg.messageId,
                        createdBy: msg.createdBy
                    });
                }

                this.view.segMessageList.setData(segData);
                this.view.flxMessagesList.isVisible = true;
                this.view.flxInarContainer.isVisible = true;
                this.view.flxReplyMessageContainer.isVisible = false;

                var totalRecords = this.state.isFilter ? this.filterData.length : this.filteredMessages.length;
                this.updateRecordRange(currentPage, this.pageSize, totalRecords);
                this.view.flxPagenations.isVisible = totalPages > 1;
                this.view.messageList.flxMessage.isVisible = totalPages > 1;
                kony.application.dismissLoadingScreen();
            } catch (e) {
                kony.print("Pagination render error: " + e.message);
            }
        },

        /* ===================== THREAD ===================== */

        // Fetches the full message thread for a given messageId ordered by newest first
        getEntireThread: function (messageId) {
            try {
                var params = {
                    filter: "messageId eq " + messageId,
                    orderby: "modifiedTs desc"
                };

                this.authPresenter.getMessageEntireThread(params, this.handleThreadResponse.bind(this), this.onGetMessagesFailure.bind(this));
            } catch (error) {
                kony.print("Error in getEntireThread: " + error.message);
            }
        },

        // Processes thread response, decodes message content and triggers attachment fetch
        handleThreadResponse: function (response) {
            try {
                if (!response || !response.messagedetail || !this.selectedPreviewMsg) {
                    kony.print("Thread response incomplete or preview missing");
                    return;
                }
                var scope = this;
                var threadMsgs = response.messagedetail
                    .filter(function (msg) {
                        return msg.messageStatus !== "1";
                    })
                    .map(function (msg) {
                        var decoded = "";
                        try {
                            decoded = atob(msg.messageContent || "");
                        } catch (e) {
                            decoded = "";
                        }
                        return {
                            messageId: msg.messageId,
                            messageDetailId: msg.messageDetailId,
                            modifiedTs: msg.modifiedTs,
                            createdByName: msg.createdByName || "",
                            createdByMail: msg.createdByMail || "",
                            messageOwner: msg.messageOwner,
                            hasAttachmentsFlag: msg.hasAttachmentsFlag,
                            messageContent: decoded,
                            subject: scope.selectedPreviewMsg.subject,
                            createdby: scope.selectedPreviewMsg.createdby,
                            category: scope.getCategoryName(scope.selectedPreviewMsg.categoryId),
                            attachments: []
                        };
                    });

                threadMsgs.sort(function (a, b) {
                    var dateA = new Date(a.modifiedTs.replace(" ", "T"));
                    var dateB = new Date(b.modifiedTs.replace(" ", "T"));
                    return dateB - dateA;
                });

                this.selectedPreviewMsg.threadMessages = threadMsgs;
                this.getAttachmentsForThread(response.messagedetail[0].messageId);
            } catch (err) {
                kony.print("Error in handleThreadResponse: " + err.message);
            }
        },

        /* ===================== ATTACHMENTS ===================== */

        // Fetches all attachments associated with the given messageId
        getAttachmentsForThread: function (messageId) {
            try {
                var params = {
                    filter: "messageId eq " + messageId
                };
                this.authPresenter.getAttachments(params, this.handleAttachmentResponse.bind(this), this.handleAttachmentResponse.bind(this));
            } catch (error) {
                kony.print("Error in getAttachmentsForThread: " + error.message);
            }
        },

        // Maps attachments to their thread messages and opens the detail view
        handleAttachmentResponse: function (response) {
            try {
                if (!Array.isArray(response.MessageCategory) || response.MessageCategory.length === 0) {
                    this.setDetailedMessage(this.selectedPreviewMsg);
                    return;
                }
                var threadMsgs = this.selectedPreviewMsg.threadMessages;
                var attachments = response.MessageCategory.filter(function (att) {
                    return String(att.isDeleted) !== "true";
                });

                attachments.forEach(function (att) {
                    var matchedMsg = threadMsgs.find(function (msg) {
                        return String(msg.messageDetailId) === String(att.messageDetailId);
                    });
                    if (matchedMsg) {
                        matchedMsg.attachments.push({
                            attachmentId: att.attachmentId,
                            fileName: att.fileName,
                            fileType: att.fileType,
                            attachmentContent: att.attachmentContent,
                            fileSize: att.fileSize
                        });
                    }
                });

                this.view.flxInarContainer.isVisible = false;
                this.view.flxReplyMessageContainer.isVisible = true;
                this.setDetailedMessage(this.selectedPreviewMsg);
            } catch (e) {
                kony.print("Error in handleAttachmentResponse: " + e.message);
                this.setDetailedMessage(this.selectedPreviewMsg);
            }
        },

        /* ===================== DETAIL VIEW ===================== */

        // Renders the full message thread and attachment UI in the detail segment
        setDetailedMessage: function (messageObj) {
            try {
                var scope = this;
                this.view.flxComposeReplyBox.isVisible = false;
                this.view.flxMessageListHeader.isVisible = false;
                this.view.flxMessageList.isVisible = true;
                this.view.lblSubject.text = messageObj.subject || "";
                this.view.lblRequestIdNameValue.text = messageObj.messageId || "";
                this.view.lblCategoryName.text = this.getCategoryName(messageObj.categoryId) || "";

                this.view.segReplyContainer.widgetDataMap = {
                    lblName: "lblName",
                    lblBRINYA: "lblBRINYA",
                    lblTimeing: "lblTimeing",
                    lblTime: "lblTime",
                    lblDaye: "lblDaye",
                    lblDearCustomer: "lblDearCustomer",
                    lblTransferDetails: "lblTransferDetails",
                    lblRegards: "lblRegards",
                    lblTeamBRINYA: "lblTeamBRINYA",
                    lblAttachments: "lblAttachments",
                    lblDownload: "lblDownload",
                    lblUserId: "lblUserId",
                    flxMessagesContainer: "flxMessagesContainer",
                    imgdown: "imgdown",
                    flxLineFirst: "flxLineFirst",
                    flxMessage: "flxMessage",
                    flxAttachments: "flxAttachments",
                    flxUploadDocuments: "flxUploadDocuments",
                    flxUploadDocumentsTwo: "flxUploadDocumentsTwo",
                    flxUploadDocumentsThree: "flxUploadDocumentsThree",
                    flxUploadDocumentsFour: "flxUploadDocumentsFour",
                    flxUploadDocumentsFive: "flxUploadDocumentsFive",
                    imgPDF: "imgPDF",
                    imgPDFTwo: "imgPDFTwo",
                    imgPDFThree: "imgPDFThree",
                    imgPDFFour: "imgPDFFour",
                    imgPDFFive: "imgPDFFive",
                    lblPDFName: "lblPDFName",
                    lblPDFNameTwo: "lblPDFNameTwo",
                    lblPDFNameThree: "lblPDFNameThree",
                    lblPDFNameFour: "lblPDFNameFour",
                    lblPDFNameFive: "lblPDFNameFive",
                    lblMB: "lblMB",
                    lblMBTwo: "lblMBTwo",
                    lblMBThree: "lblMBThree",
                    lblMBFour: "lblMBFour",
                    lblMBFive: "lblMBFive"
                };

                if (!messageObj || !messageObj.threadMessages) {
                    this.view.segReplyContainer.setData([]);
                    return;
                }

                this.view.imgReply.onTouchEnd = this.openReply.bind(this, messageObj.messageId, messageObj.categoryId, messageObj.subject, messageObj.createdby);
                this.view.imgReply.isVisible = true;
                this.view.imgCheckBox.onTouchEnd = this.navigateBackToList.bind(this);
                this.view.imgCheckBox.src = "arrowbackbri.png";
                this.view.flxLeftContainer.isVisible = true;
                this.view.flxStatus.isVisible = true;

                var flxKeys = ["flxUploadDocuments", "flxUploadDocumentsTwo", "flxUploadDocumentsThree", "flxUploadDocumentsFour", "flxUploadDocumentsFive"];
                var imgKeys = ["imgPDF", "imgPDFTwo", "imgPDFThree", "imgPDFFour", "imgPDFFive"];
                var nameKeys = ["lblPDFName", "lblPDFNameTwo", "lblPDFNameThree", "lblPDFNameFour", "lblPDFNameFive"];
                var sizeKeys = ["lblMB", "lblMBTwo", "lblMBThree", "lblMBFour", "lblMBFive"];

                var replyData = messageObj.threadMessages.map(function (m, index) {
                    var attachments = m.attachments || [];
                    var attachmentCount = attachments.length;

                    var attachmentUI = {
                        flxAttachments: { isVisible: attachmentCount > 0 },
                        lblAttachments: {
                            text: attachmentCount > 0 ? attachmentCount + kony.i18n.getLocalizedString("i18n.BRI.Attachment") : "",
                            isVisible: attachmentCount > 0
                        },
                        flxUploadDocuments: { isVisible: false },
                        flxUploadDocumentsTwo: { isVisible: false },
                        flxUploadDocumentsThree: { isVisible: false },
                        flxUploadDocumentsFour: { isVisible: false },
                        flxUploadDocumentsFive: { isVisible: false }
                    };

                    attachments.slice(0, 5).forEach(function (att, i) {
                        attachmentUI[flxKeys[i]] = {
                            isVisible: true,
                            onClick: function () {
                                scope.authPresenter.downloadMultipleAttachments(att);
                            }
                        };
                        attachmentUI[imgKeys[i]] = { src: scope.authPresenter.getImageByType(att.fileType) };
                        attachmentUI[nameKeys[i]] = { text: att.fileName || "" };
                        attachmentUI[sizeKeys[i]] = { text: scope.authPresenter.getReadableFileSize(att.fileSize) || "" };
                    });

                    return Object.assign({
                        rowId: index,
                        lblName: { text: m.createdByName ? m.createdByName.charAt(0).toUpperCase() : " " },
                        lblBRINYA: { text: m.createdByName || " " },
                        lblTimeing: { text: scope.authPresenter.formatDateTimeForPreview(m.modifiedTs) || "" },
                        lblTime: { text: "" },
                        lblUserId: { text: m.createdby },
                        lblDaye: { text: "" },
                        lblDearCustomer: { isVisible: false },
                        flxMessage: { isVisible: m.messageContent !== "" },
                        lblTransferDetails: { text: m.messageContent || "" },
                        lblTeamBRINYA: { isVisible: false },
                        flxMessagesContainer: { isVisible: false },
                        flxLineFirst: { isVisible: true },
                        imgdown: {
                            src: "downarrow.png",
                            onTouchEnd: function (eventobject) {
                                try {
                                    if (!eventobject._kwebfw_ || !eventobject._kwebfw_.ii) {
                                        kony.print("Row metadata missing");
                                        return;
                                    }
                                    var indices = eventobject._kwebfw_.ii.split(",");
                                    var rowIndex = parseInt(indices[1]);
                                    var seg = scope.view.segReplyContainer;
                                    var rowData = seg.data[rowIndex];
                                    var isExpanded = rowData.flxMessagesContainer.isVisible;
                                    rowData.flxMessagesContainer.isVisible = !isExpanded;
                                    rowData.imgdown.src = isExpanded ? "downarrow.png" : "uparrow.png";
                                    rowData.flxLineFirst.isVisible = isExpanded;
                                    seg.setDataAt(rowData, rowIndex);
                                } catch (e) {
                                    kony.print("Error in imgdown onTouchEnd: " + e.message);
                                }
                            }
                        },
                        lblRegards: { isVisible: false },
                        lblDownload: {
                            onTouchEnd: function () {
                                scope.authPresenter.downloadMultipleAttachments(attachments);
                            }
                        }
                    }, attachmentUI);
                });

                this.view.segReplyContainer.setData(replyData);
                this.view.flxInarContainer.isVisible = false;
                this.view.flxReplyMessageContainer.isVisible = true;
                kony.application.dismissLoadingScreen();
            } catch (error) {
                kony.print("Error in setDetailedMessage: " + error.message);
            }
        },

        // Opens the reply compose box and pre-fills subject, category and message ID
        openReply: function (messageId, categoryId, subject, createdBy) {
            try {
                var scope = this;
                this.view.flxComposeReplyBox.isVisible = true;
                this.view.flxReplyComponents.preshow();
                this.view.flxReplyComponents.clearattachment();
                this.view.flxReplyComponents.isReplyMode = true;
                this.view.flxReplyComponents.btnsend.setEnabled(false);
                this.view.flxReplyComponents.btnsend.skin = "sknBtnDisabledeaebeb";
                this.view.flxReplyComponents.txtTransfer.text = subject;
                this.view.flxReplyComponents.txtTransfer.setEnabled(false);
                this.view.flxReplyComponents.lblHeading.isVisible = true;
                this.view.flxReplyComponents.lblRequestId.isVisible = true;
                this.view.flxReplyComponents.lblSubMax.isVisible = false;
                this.view.flxReplyComponents.lblHeading.text = kony.i18n.getLocalizedString("i18n.BRI.ReplyHeading");
                this.view.flxReplyComponents.lblRequestId.text = createdBy;
                this.view.flxReplyComponents.lblDeletes.onTouchEnd = function () {
                    scope.closeCompose();
                };
                this.view.flxReplyComponents.imgClose.onTouchEnd = function () {
                    scope.closeCompose();
                };
                this.view.flxReplyComponents.txtTransfer.skin = "sknTxt929393SemiBold14px";
                this.view.flxReplyComponents.flxAccountDropdown.isVisible = false;
                this.view.flxReplyComponents.lblSelectedAccount.text = this.getCategoryName(categoryId);
                this.view.flxReplyComponents.lblSelectedAccount.skin = "sknLbl929393SemiBold14px";
                this.view.flxReplyComponents.lblSelectedAccount.setEnabled(false);
                this.view.flxReplyComponents.btnCancel.onClick = function () {
                    scope.closeCompose();
                };
                this.view.flxReplyComponents.btnsend.onClick = function () {
                    scope.sendSecureMessage(messageId, categoryId, createdBy);
                };
            } catch (error) {
                kony.print("Error in openReply: " + error.message);
            }
        },



        // Builds and sends the reply message payload with Base64-encoded content
        sendSecureMessage: function (messageId, categoryId, createdBy) {
            try {
                var subject = this.view.flxReplyComponents.txtTransfer.text;
                var content = this.view.flxReplyComponents.txtAreaDetails.text;
                var userInfo = this.authPresenter.getCustomInfo("userinfo");
                var companyId = userInfo && userInfo.companyid ? userInfo.companyid : "";
                var fileobject = this.authPresenter.getCustomInfo("Fileobject");

                var params = {
                    branchId: "",
                    subject: subject,
                    companyId: companyId,
                    isDeleted: "0",
                    createdby: createdBy,
                    customerId: "",
                    categoryId: categoryId,
                    message: content ? this.encodeToBase64(content) : "",
                    hasAttachment: fileobject && fileobject.length > 0 ? "1" : "0"
                };

                var threadData = {
                    MessageCategory: [{ messageId: messageId }]
                };

                this.authPresenter.composeNewMessageSuccessCallback(
                    params,
                    this.errorCallbackreply.bind(this),
                    threadData
                );
            } catch (error) {
                kony.print("Error in sendSecureMessage: " + error.message);
            }
        },

        // Marks a specific message as read by updating its read status via the service
        markMessageAsRead: function (messageID) {
            try {
                var request = {
                    messageDetailId: messageID,
                    isReadByBank: "1",
                    isDeleted: "0"
                };
                this.authPresenter.updateInboxReadStatus(request, function () { }, function () { });
            } catch (error) {
                kony.print("Error in markMessageAsRead: " + error.message);
            }
        },

        // Shows an error popup and refreshes the inbox on reply send failure
        errorCallbackreply: function () {
            try {
                var scope = this;
                this.view.flxConfirmPopup.isVisible = true;
                this.view.ErrorMessage.lblErrorDescription.text = kony.i18n.getLocalizedString("i18n.BRI.SendMessageError");
                this.view.ErrorMessage.btnOk.onClick = function () {
                    scope.view.flxConfirmPopup.isVisible = false;
                    scope.getMessageData();
                };
                kony.application.dismissLoadingScreen();
            } catch (error) {
                kony.print("Error in errorCallbackreply: " + error.message);
            }
        },

        /* ===================== HELPERS ===================== */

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
        },

        // Decodes a Base64 string and strips newline characters
        decodeBase64: function (text) {
            try {
                return atob(text || "").replace(/[\r\n]+/g, " ");
            } catch (e) {
                return text || "";
            }
        },

        // Truncates text to the given length and appends ellipsis if needed
        truncateText: function (txt, len) {
            try {
                if (!txt) return "";
                return txt.length > len ? txt.substring(0, len) + "..." : txt;
            } catch (error) {
                kony.print("Error in truncateText: " + error.message);
                return txt || "";
            }
        },

        // Returns to the message list view and refreshes data only if a read status was updated
        navigateBackToList: function () {
            try {
                this.view.pagination.currentPage = this.currentPageIndex;
                this.view.flxInarContainer.isVisible = true;
                this.view.flxReplyMessageContainer.isVisible = false;
                this.view.flxMessageList.isVisible = false;
                this.view.flxMessageListHeader.isVisible = true;
                if (this.back === "update") {
                    this.getMessageData();
                }
            } catch (error) {
                kony.print("Error in navigateBackToList: " + error.message);
            }
        },

        // Updates the record range labels showing start, end and total count for the current page
        updateRecordRange: function (page, size, total) {
            try {
                var start = (page - 1) * size + 1;
                var end = Math.min(page * size, total);
                this.view.messageList.lblNumFirst.text = start.toString();
                this.view.messageList.NumSecand.text = end.toString();
                this.view.messageList.lblPageCount.text = total.toString();
            } catch (error) {
                kony.print("Error in updateRecordRange: " + error.message);
            }
        },

        // Returns the category name for a given categoryId from the cached Categories list
        getCategoryName: function (categoryId) {
            try {
                var category = this.Categories.find(function (c) {
                    return c.categoryId == categoryId;
                });
                return category ? category.categoryName : "";
            } catch (error) {
                kony.print("Error in getCategoryName: " + error.message);
                return "";
            }
        },


        // Logs service call failures to the console
        onGetMessagesFailure: function (err) {
            kony.print("Service failure: " + JSON.stringify(err));
        },

        // Initialises pagination for the outbox with the current filtered messages
        initOutboxPagination: function () {
            try {
                this.view.pagination.init(this.view.pagination, this.onGetMessagesSuccess.bind(this), this.pageSize);
                this.view.pagination.setData(this.filteredMessages);
            } catch (error) {
                kony.print("Error in initOutboxPagination: " + error.message);
            }
        },

        // Persists current filter and page state to custom info for restoration on back navigation
        saveInboxViewState: function () {
            try {

                this.authPresenter.setCustomInfo("isThreadNavigation", true);
                this.authPresenter.setCustomInfo("currentFilter", this.state.isFilter ? this.state.currentFilter : null);
                this.authPresenter.setCustomInfo("currentPage", this.view.pagination.currentPage);
            } catch (error) {
                kony.print("Error in saveInboxViewState: " + error.message);
            }
        },

        // Applies the selected dropdown filter and re-initialises pagination with filtered data
        applyFilterData: function () {
            try {
                var selectedIndex = this.view.messageList.segDetails.selectedRowIndex[1];
                this.state.isFilter = true;
                this.state.currentFilter = selectedIndex;

                var segData = this.view.messageList.segDetails.data || [];
                for (var i = 0; i < segData.length; i++) {
                    segData[i].flxLabelDropDown = Object.assign({}, segData[i].flxLabelDropDown, {
                        skin: i === selectedIndex ? "sknSegBgddeffcBr4px292929BDTSemiBold14px" : "sknDefault"
                    });
                }
                this.view.messageList.segDetails.setData(segData);

                this.filterData = this.applyFilter(selectedIndex, this.updatedData);
                if (!this.filterData.length) {
                    this.emptyResponse();
                    return;
                }

                this.view.flxNoMessageContainer.isVisible = false;
                this.view.segMessageList.isVisible = true;
                this.view.pagination.init(this.view.pagination, this.onGetMessagesSuccess.bind(this), this.pageSize);
                this.view.pagination.setData(this.filterData);
                this.view.messageList.flxDropDown.isVisible = false;
            } catch (error) {
                kony.print("Error in applyFilterData: " + error.message);
            }
        },

        // Clears the active filter and reloads the full unfiltered message list
        resetFilter: function () {
            try {
                this.state.isFilter = false;
                this.state.currentFilter = 0;
                if (!this.updatedData.length) {
                    this.emptyResponse();
                    return;
                }
                this.view.pagination.init(this.view.pagination, this.onGetMessagesSuccess.bind(this), this.pageSize);
                this.view.pagination.setData(this.updatedData);
            } catch (error) {
                kony.print("Error in resetFilter: " + error.message);
            }
        },

        // Toggles the filter dropdown and populates it with All, Read and Unread options
        openDropDown: function () {
            try {
                var isVisible = this.view.messageList.flxDropDown.isVisible;
                this.view.messageList.flxDropDown.isVisible = !isVisible;
                if (!isVisible) {
                    this.view.messageList.segDetails.onRowClick = this.applyFilterData.bind(this);
                    this.view.messageList.segDetails.widgetDataMap = {
                        lblDropDownValue: "lblDropDownValue"
                    };
                    this.view.messageList.segDetails.setData([
                        { lblDropDownValue: kony.i18n.getLocalizedString("i18n.BRI.FilterAll") },
                        { lblDropDownValue: kony.i18n.getLocalizedString("i18n.BRI.FilterRead") },
                        { lblDropDownValue: kony.i18n.getLocalizedString("i18n.BRI.FilterUnread") }
                    ]);
                }
            } catch (error) {
                kony.print("Error in openDropDown: " + error.message);
            }
        },

        // Hides the message list and shows the empty state container
        emptyResponse: function () {
            try {
                this.view.flxNoMessageContainer.isVisible = true;
                this.view.flxSepraterLine.isVisible = false;
                this.view.segMessageList.isVisible = false;
                kony.application.dismissLoadingScreen();
            } catch (error) {
                kony.print("Error in emptyResponse: " + error.message);
            }
        },

        // Filters message data by read/unread status based on the selected filter index
        applyFilter: function (filterIndex, data) {
            try {
                if (!Array.isArray(data)) return [];
                switch (filterIndex) {
                    case 1:
                        return data.filter(function (item) { return item.isReadByBank === "true"; });
                    case 2:
                        return data.filter(function (item) { return item.isReadByBank === "false"; });
                    case 0:
                    default:
                        return data;
                }
            } catch (error) {
                kony.print("Error in applyFilter: " + error.message);
                return [];
            }
        },



        // Reloads message data when the screen breakpoint changes between mobile and desktop
        onBreakpointChange: function () {
            try {
                kony.print("Breakpoint changed to: " + kony.application.getCurrentBreakpoint());
                this.getMessageData();
            } catch (error) {
                kony.print("Error in onBreakpointChange: " + error.message);
            }
        },

        // Closes the compose box, showing a confirmation popup if there is unsaved input or attachments
        closeCompose: function () {
            try {
                var scope = this;
                var isInputted = this.view.flxReplyComponents.txtAreaDetails.text.trim() !== "";
                var fileobject = this.authPresenter.getCustomInfo("Fileobject");
                var isFileAdded = fileobject && fileobject.length > 0;

                if (isInputted || isFileAdded) {
                    this.view.confirmationNewPopup.isVisible = true;
                    this.view.confirmationNewPopup.zIndex = 999;
                    this.view.confirmationNewPopup.rTxPopupDescription.isVisible = false;
                    this.view.confirmationNewPopup.lblDescription.isVisible = true;
                    this.view.confirmationNewPopup.lblDescription.text = kony.i18n.getLocalizedString("i18n.BRI.MessageCancel");
                    this.view.confirmationNewPopup.btnCancel.onClick = function () {
                        scope.view.confirmationNewPopup.isVisible = false;
                    };
                    this.view.confirmationNewPopup.btnYes.onClick = function () {
                        scope.view.flxComposeReplyBox.isVisible = false;
                        scope.view.confirmationNewPopup.isVisible = false;
                    };

                } else {
                    this.view.flxComposeReplyBox.isVisible = false;
                }
            } catch (error) {
                kony.print("Error in closeCompose: " + error.message);
            }
        }
    };
});