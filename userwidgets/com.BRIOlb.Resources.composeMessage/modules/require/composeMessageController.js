define({
    fileObject: [],
    fileCount: 0,
    isReplyMode: false,
    clientProperties: null,
    // preshow action to clear values and initialize
    preshow: function () {
        this.fileObject = [];
        this.fileCount = 0;
        var scope = this;
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance()
            .getModuleManager()
            .getModule("AuthModule")
            .presentationController;
        this.clientProperties = AuthPresenter.getCustomInfo("CLIENT_PROPERTIES");
        this.view.lblAttachmentError.isVisible = false;
        this.view.txtAreaDetails.text = "";
        this.view.txtTransfer.text = "";
        this.view.txtUserId.text = "";
        this.view.lblSubMax.text = kony.i18n.getLocalizedString("i18n.BRI.msgMaxCharacters") + this.clientProperties.SUBJECT_CHAR_LIMIT + kony.i18n.getLocalizedString("i18n.BRI.characters");
        this.view.lblMsgMax.text = kony.i18n.getLocalizedString("i18n.BRI.msgMaxCharacters") + this.clientProperties.MESSAGE_CHAR_LIMIT + kony.i18n.getLocalizedString("i18n.BRI.characters");
        this.view.imgLink.isVisible = true;
        this.view.imgLink.setEnabled(true);
        this.view.txtUserId.maxTextLength = 10;
        this.view.imgLink.src = "linkbrinew.png";
        this.view.lblTextBold.text = "(" + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageFirst") + this.clientProperties.MESSAGE_ATTACHMENT_COUNT + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageSecond") + this.clientProperties.MESSAGE_ATTACHMENT_FILESIZE + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageThird") + ")";
        this.view.lblSelectedAccount.text = "Select Category";
        this.view.lblSelectedAccount.skin = "sknLblB5B6B6Normal14px";
        this.view.lblUserIdError.isVisible = false;
        this.view.txtUserId.onEndEditing = function () {
            var val = scope.view.txtUserId.text.length;

            if (val === 0) {
                // Don't show error when field is empty
                scope.view.lblUserIdError.isVisible = false;
                scope.view.flxUserIdBox.skin = "sknFlxBootomBorderB5B6B61px";
            }
            else if (JSON.stringify(val) === scope.clientProperties.USER_ID_LIMIT) {
                // Don't show error when field is empty
                var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
                var params = {
                    "profileUserName": "profileUserName eq " + scope.view.txtUserId.text
                }
                AuthPresenter.validateUserId(params, onValidateUserIdSuccess, onValidateUserIdError);
                function onValidateUserIdSuccess(response) {
                    if (response.MessageCategory.length === 0) {
                        scope.view.lblUserIdError.text = kony.i18n.getLocalizedString("i18n.BRI.InvalidUserId");
                        scope.view.lblUserIdError.isVisible = true;
                        scope.view.flxUserIdBox.skin = "sknFlxBre840408pxError";
                        scope.enableSendButton();
                    }
                    var userInfo = AuthPresenter.getCustomInfo("userinfo");
                    var companyId = userInfo && userInfo.companyid ? userInfo.companyid : "";
                    if (response.MessageCategory[0].companyId === companyId) {
                        scope.view.lblUserIdError.isVisible = false;
                        scope.view.flxUserIdBox.skin = "sknFlxBootomBorderB5B6B61px";
                    }
                    else {
                        scope.view.lblUserIdError.text = kony.i18n.getLocalizedString("i18n.BRI.InvalidUserId");
                        scope.view.lblUserIdError.isVisible = true;
                        scope.view.flxUserIdBox.skin = "sknFlxBre840408pxError";
                    }
                    scope.enableSendButton();
                }
                function onValidateUserIdError(response) {
                    scope.view.lblUserIdError.text = kony.i18n.getLocalizedString("i18n.BRI.InvalidUserId");
                    scope.view.lblUserIdError.isVisible = true;
                    scope.view.flxUserIdBox.skin = "sknFlxBre840408pxError";
                    scope.enableSendButton();
                }
                kony.application.dismissLoadingScreen();
            }
            else if (val < 10) {
                // Show error only when user has started typing but less than 10 chars
                scope.view.lblUserIdError.text = kony.i18n.getLocalizedString("i18n.BRI.UserIdError");
                scope.view.lblUserIdError.isVisible = true;
                scope.view.flxUserIdBox.skin = "sknFlxBre840408pxError";
            } else {
                // Valid length
                scope.view.lblUserIdError.isVisible = false;
                scope.view.flxUserIdBox.skin = "sknFlxBootomBorderB5B6B61px";
            }

            scope.enableSendButton();
        };
        this.view.txtTransfer.onTextChange = function () {
            var txt = scope.view.txtTransfer.text;
            scope.enableSendButton();
            txt = scope.sanitizeText(txt);
            scope.view.txtTransfer.text = txt;
        };
        this.view.imgLink.onTouchEnd = function () {
            scope.browseFiles();
        };
        this.view.txtAreaDetails.onTextChange = function () {
            var txt = scope.view.txtAreaDetails.text;
            scope.enableSendButton();
            txt = scope.sanitizeText(txt);
            scope.view.txtAreaDetails.text = txt;
        };
        this.view.btnsend.setEnabled(false);
        this.view.flxAccountDropdown.isVisible = false;
        this.view.btnsend.skin = "sknBtnDisabledeaebeb";
        this.view.segDocuments.setData([]);
    },

    // to remove the restricted characters from the text
    sanitizeText: function (text) {
        var restrictedRegex = /[~!@#$%^&*+\-=_?<>:,.\/"(){}\[\]\\|';]/g;
        return text.replace(restrictedRegex, "");
    },
    // validation for filename
    isMaliciousFileNameFound: function (files) {
        var temp = files.filter(function (file) {
            // Allow only a-z, A-Z, 0-9
            var regex = /^[a-zA-Z0-9]+$/;

            // remove extension if needed
            var fileName = file.name;
            var nameWithoutExt = fileName.split('.').slice(0, -1).join('.') || fileName;

            return !regex.test(nameWithoutExt);
        });

        return temp.length > 0;
    },
    // open browse files 
    browseFiles: function () {
        if (this.view.lblAttachmentError.isVisible) {
            this.view.lblAttachmentError.isVisible = false;
        }
        this.enableSendButton();
        var config = this.getBrowseFilesConfig();
        this.isReply = false;
        kony.io.FileSystem.browse(config, this.browseFilesCallback.bind(this, "compose"));
    },

    // to get the browser files configuration
    getBrowseFilesConfig: function () {
        var config = {
            selectMultipleFiles: true,
            filter: ["text/csv", "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "image/png", "application/msword", "image/jpeg", "application/pdf", "text/plain", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
        };
        return config;
    },
    // callback for browsing files
    browseFilesCallback: function (type, event, files) {
        this.bindFiles(files);
    },
    // to truncate string with given length
    truncateStringWithGivenLength: function (str, maxLength) {
        str = str || "N/A";
        if (kony.sdk.isNullOrUndefined(maxLength)) {
            return str;
        }
        if (!kony.sdk.isNullOrUndefined(maxLength) && maxLength > str.length) {
            return str;
        }
        var result = str.substring(0, maxLength - 3);
        result = result + "...";
        return result;
    },
    // to check size of the files
    getReadableFileSize: function (fileSizeInBytes) {
        if (fileSizeInBytes < 1024 * 1024) {
            // Less than 1 MB → show in KB
            return (fileSizeInBytes / 1024).toFixed(2) + " KB";
        } else {
            // 1 MB or more → show in MB
            return (fileSizeInBytes / (1024 * 1024)).toFixed(2) + " MB";
        }
    },
    // To set the attachments from draft
    setAttachments: function (attachments) {
        if (!attachments || attachments.length === 0) return;

        attachments = attachments.filter(function (att) {
            return String(att.isDeleted) !== "true";
        });
        this.fileObject = [];
        this.fileCount = 0;
        this.view.segDocuments.setData([]);
        if (attachments.length > 0) {
            var files = attachments.map(function (att) {
                return {
                    file: {
                        name: att.fileName,
                        size: att.fileSize || 0,
                        type: att.fileType || ""
                    },
                    attachmentId: att.attachmentId,
                    attachmentContent: att.attachmentContent,
                    isDraftAttachment: true
                };
            });

            this.bindFiles(files);
        }
    },
    // To bind the files to the widget based on validations
    bindFiles: function (files) {
        var self = this;
        this.fileCount = this.fileCount || 0;
        this.fileObject = this.fileObject || [];
        //  Check if adding these files would exceed the limit
        var maxAllowed = Number("5");
        var currentCount = self.fileObject.length;
        var totalAfterAdding = currentCount + files.length;

        // Check if user already has maximum files
        if (currentCount >= maxAllowed) {
            self.view.lblAttachmentError.text = kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageFirst") + this.clientProperties.MESSAGE_ATTACHMENT_COUNT
                + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageSecond") + this.clientProperties.MESSAGE_ATTACHMENT_FILESIZE
                + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageThird");
            self.view.lblAttachmentError.isVisible = true;
            self.enableSendButton();
            return;
        }

        // NEW: Check if adding these files would exceed the limit
        if (totalAfterAdding > maxAllowed) {
            var remaining = maxAllowed - currentCount;
            self.view.lblAttachmentError.text = kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageFirst") + this.clientProperties.MESSAGE_ATTACHMENT_COUNT
                + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageSecond") + this.clientProperties.MESSAGE_ATTACHMENT_FILESIZE
                + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageThird");
            self.view.lblAttachmentError.isVisible = true;
            self.enableSendButton();
            return;
        }
        var isDraftAttachment = files[0] && files[0].isDraftAttachment === true;
        if (!isDraftAttachment) {
            if (this.isFileSizeExceeds(files)) {
                self.view.lblAttachmentError.text = kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageFirst") + this.clientProperties.MESSAGE_ATTACHMENT_COUNT
                    + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageSecond") + this.clientProperties.MESSAGE_ATTACHMENT_FILESIZE
                    + kony.i18n.getLocalizedString("i18n.BRI.AttachmentMessageThird");
                self.view.lblAttachmentError.isVisible = true;
                self.enableSendButton();
                return;
            } else if (this.isFileAlreadyAdded(files)) {
                self.view.lblAttachmentError.text = kony.i18n.getLocalizedString("i18n.BRI.FileAlreadyAdded");
                self.view.lblAttachmentError.isVisible = true;
                self.enableSendButton();
                return;
            } else if (!this.isFileTypeSupported(files)) {
                self.view.lblAttachmentError.text = kony.i18n.getLocalizedString("i18n.BRI.FileTypeNotSupported");
                self.view.lblAttachmentError.isVisible = true;
                self.enableSendButton();
                return;
            } else if (this.isMaliciousFileNameFound(files)) {
                self.view.lblAttachmentError.text = kony.i18n.getLocalizedString("i18n.BRI.MaliciousFileName");
                self.view.lblAttachmentError.isVisible = true;
                self.enableSendButton();
                return;
            }
        }
        if (files && files.length > 0) {
            if (self.fileObject.length + files.length === Number("5")) {
                self.view.imgLink.setEnabled(false);
                this.view.imgLink.src = "link.png"
            } else {
                self.view.imgLink.setEnabled(true);
                this.view.imgLink.src = "linkbrinew.png"
            }
            self.view.flxAttachedDocuments.isVisible = true;
            self.view.segDocuments.isVisible = true;
            var dataToAdd = files.map(function (dataItem) {
                self.fileCount++;
                self.fileObject.push(dataItem);
                var fileName = dataItem.file.name.length > 20 ? self.truncateStringWithGivenLength(dataItem.file.name + "...", 20) : dataItem.file.name;
                var fileIcon = self.getImageByType(dataItem.file.type);
                var fileSizeText = self.getReadableFileSize(dataItem.file.size);
                return {
                    "imgPDF": fileIcon,
                    "lblPDFName": fileName,
                    "lblMB": fileSizeText,
                    "imgcross": {
                        "onTouchEnd": function (eventobject, xcoord, ycoord, context) {
                            var segment = self.view.segDocuments;
                            var sectionIndex = context.sectionIndex;
                            var rowIndex = context.rowIndex;

                            // Remove from segment
                            segment.removeAt(rowIndex, sectionIndex);
                            // Remove from fileObject
                            self.fileObject.splice(rowIndex, 1);
                            self.fileCount--;
                            if (self.fileCount < 5) {
                                self.view.imgLink.setEnabled(true);
                                self.view.imgLink.src = "linkbrinew.png"
                            }
                            self.view.forceLayout();
                            self.enableSendButton();
                        }
                    },
                };
            });
            // Get existing segment data
            var data = self.view.segDocuments.data;
            if (data && data.length === 1 &&
                !data[0].lblPDFName &&
                !data[0].lblMB &&
                !data[0].imgPDF) {

                data = [];
            }
            if (data && data.length > 0) {
                dataToAdd.forEach(function (item) {
                    data.push(item);
                });
            } else {
                data = dataToAdd;
            }
            // Segment data map
            var dataMap = {
                "imgPDF": "imgPDF",
                "lblPDFName": "lblPDFName",
                "lblMB": "lblMB",
                "imgcross": "imgcross"
            };
            self.view.segDocuments.widgetDataMap = dataMap;
            self.view.segDocuments.setData(data);
            self.view.forceLayout();
            self.enableSendButton();
            var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
            AuthPresenter.setCustomInfo("Fileobject", self.fileObject);
        }

    },
    // To convert MB to Bytes
    convertMBToBytes: function (mb) {
        return mb * 1024 * 1024;
    },
    // to check if the file size exceeds the limit
    isFileSizeExceeds: function (files) {
        var size = this.convertMBToBytes("5")
        var temp = files.filter(function (file) {
            return file.size > size;
        });
        return temp.length > 0;
    },
    // To check if the file is already added
    isFileAlreadyAdded: function (files) {
        var self = this;
        return this.fileObject.some(function (existing) {
            var existingName = self.getFileName(existing);
            return files.some(function (f) {
                return existingName === self.getFileName(f);
            });
        });
    },
    // to check if the file is supported
    isFileTypeSupported: function (files) {
        filetype = files[0].file.type;
        if (filetype == "image/png" || filetype == "application/msword" || filetype == "image/jpeg" ||
            filetype == "application/vnd.ms-excel" ||         // for .xls files
            filetype == "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||  // for .xlsx files
            filetype == "text/csv" ||                     // for .csv files
            filetype == "application/pdf" || filetype == "text/plain" ||
            filetype == "application/vnd.openxmlformats-officedocument.wordprocessingml.document") return true;
        return false;
    },
    // clear attachment from the widget
    clearattachment: function () {
        this.view.flxAttachedDocuments.setVisibility(false);
        this.view.flxUploadDocumentFive.setVisibility(false);
        this.view.flxUploadDocumentsFour.setVisibility(false);
        this.view.flxUploadDocumentsThree.setVisibility(false);
        this.view.flxUploadDocumentsTwo.setVisibility(false);
        this.view.flxUploadDocuments.setVisibility(false);
        this.view.imgPDFFive.src = "";
        this.view.lblHeadingFive.text = "";
        this.view.lblMDDetailFive.text = "";
        this.view.imgPDFFour.src = "";
        this.view.lblHeadingFour.text = "";
        this.view.lblMBDetailFour.text = "";
        this.view.imgPDFThree.src = "";
        this.view.lblHeadingThree.text = "";
        this.view.lblMBDetailsThree.text = "";
        this.view.imgPDF.src = "";
        this.view.lblPDFName.text = "";
        this.view.lblMB.text = "";
        this.view.imgPDFTwo.src = "";
        this.view.lblPDFName2.text = "";
        this.view.lblMBDeatils.text = "";
    },
    // enable send button based on validations
    enableSendButton: function () {
        let MessageContent = (this.view.txtAreaDetails.text || "").trim();
        let Subject = (this.view.txtTransfer.text || "").trim();
        let Category = (this.view.lblSelectedAccount.text || "").trim();
        let userId = (this.view.txtUserId.text || "").trim();

        var isValidUserId = this.isReplyMode || JSON.stringify(userId.length) === this.clientProperties.USER_ID_LIMIT && !this.view.lblUserIdError.isVisible;

        var isValidDetails = (MessageContent.length > 0 && MessageContent.length <= this.clientProperties.MESSAGE_CHAR_LIMIT);
        var isValidTransfer = (Subject.length > 0 && Subject.length <= this.clientProperties.SUBJECT_CHAR_LIMIT);
        var isValidAccount = (Category !== "" &&
            Category !== kony.i18n.getLocalizedString("i18n.BRI.selectcategory"));

        var hasAttachment = this.fileObject && this.fileObject.length > 0;
        var isContentPresent = isValidDetails || hasAttachment;
        var noAttachmentError = !this.view.lblAttachmentError.isVisible;

        if (isValidAccount && isValidTransfer && isContentPresent && noAttachmentError && isValidUserId) {
            this.view.btnsend.setEnabled(true);
            this.view.btnsend.skin = "sknBtnBg1078CARadius8pxF8F9F916px";
        } else {
            this.view.btnsend.setEnabled(false);
            this.view.btnsend.skin = "sknBtnDisabledeaebeb";
        }
    },

    // to get image based on file type
    getImageByType: function (type) {
        var image;
        switch (type) {
            case "application/pdf":
            case "ATTACH_TYPE_PDF":
                image = "pdf_image.png";
                break;
            case "text/plain":
            case "ATTACH_TYPE_TXT":
                image = "txt_image.png";
                break;
            case "image/jpeg":
            case "ATTACH_TYPE_JPEG":
            case "ATTACH_TYPE_JPG":
                image = "jpeg_image.png";
                break;
            case "application/msword":
            case "ATTACH_TYPE_DOC":
                image = "doc_image.png";
                break;
            case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
            case "ATTACH_TYPE_DOCX":
                image = "docx_image.png";
                break;
            case "image/png":
            case "ATTACH_TYPE_PNG":
                image = "png_image.png"
                break;
            case "application/vnd.ms-excel":
            case "ATTACH_TYPE_XLS":
                image = "xls_image.png";   // Image for Excel (.xls)
                break;
            case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
            case "ATTACH_TYPE_XLSX":
                image = "xlsx_image.png";  // Image for Excel (.xlsx)
                break;
            case "text/csv":
            case "ATTACH_TYPE_CSV":
                image = "csv_image.png";   // Image for CSV (.csv)
                break;
        }
        return image;
    },
    // to setup and show categories
    showCategory: function (data) {
        this.view.segAccount.widgetDataMap = {
            lblAccount: "category"
        };
        var categoryData = [];
        if (data && data.length > 0) {
            data.forEach(function (item) {
                if (item.categoryName) {
                    categoryData.push({
                        category: item.categoryName
                    });
                }
            });
        }


        this.view.segAccount.setData(categoryData);

        if (this.view.flxAccountDropdown.isVisible)
            this.view.flxAccountDropdown.isVisible = false;

        else
            this.view.flxAccountDropdown.isVisible = true;

    },

    // on categorical row changes
    onRowChanges: function () {
        this.view.lblSelectedAccount.text = this.view.segAccount.selectedRowItems[0].category;
        this.view.lblSelectedAccount.skin = "sknLbl29292914px";
        this.view.flxAccountDropdown.isVisible = false;
        this.enableSendButton();

    },
    // to get file name
    getFileName: function (file) {
        // New file from browse: file.name
        if (file.name) {
            return file.name;
        }
        // Draft attachment: file.file.name
        if (file.file && file.file.name) {
            return file.file.name;
        }
        return "";
    },

    //  FIXED: Get file size from either structure
    getFileSize: function (file) {
        // New file from browse: file.size
        if (file.size !== undefined) {
            return file.size;
        }
        // Draft attachment: file.file.size
        if (file.file && file.file.size !== undefined) {
            return file.file.size;
        }
        return 0;
    },

    // Get file type from either structure
    getFileType: function (file) {
        // New file from browse: file.type
        if (file.type) {
            return file.type;
        }
        // Draft attachment: file.file.type
        if (file.file && file.file.type) {
            return file.file.type;
        }
        return "";
    },



});