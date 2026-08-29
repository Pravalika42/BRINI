/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "MessageCategory", "objectService" : "Messages"};

    var setterFunctions = {
        categoryDesc: function(val, state) {
            context["field"] = "categoryDesc";
            context["metadata"] = (objectMetadata ? objectMetadata["categoryDesc"] : null);
            state['categoryDesc'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        categoryId: function(val, state) {
            context["field"] = "categoryId";
            context["metadata"] = (objectMetadata ? objectMetadata["categoryId"] : null);
            state['categoryId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        categoryName: function(val, state) {
            context["field"] = "categoryName";
            context["metadata"] = (objectMetadata ? objectMetadata["categoryName"] : null);
            state['categoryName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        categoryTheme: function(val, state) {
            context["field"] = "categoryTheme";
            context["metadata"] = (objectMetadata ? objectMetadata["categoryTheme"] : null);
            state['categoryTheme'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        companyId: function(val, state) {
            context["field"] = "companyId";
            context["metadata"] = (objectMetadata ? objectMetadata["companyId"] : null);
            state['companyId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        createdTs: function(val, state) {
            context["field"] = "createdTs";
            context["metadata"] = (objectMetadata ? objectMetadata["createdTs"] : null);
            state['createdTs'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        modifiedTs: function(val, state) {
            context["field"] = "modifiedTs";
            context["metadata"] = (objectMetadata ? objectMetadata["modifiedTs"] : null);
            state['modifiedTs'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userId: function(val, state) {
            context["field"] = "userId";
            context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
            state['userId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        filter: function(val, state) {
            context["field"] = "filter";
            context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
            state['filter'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        subject: function(val, state) {
            context["field"] = "subject";
            context["metadata"] = (objectMetadata ? objectMetadata["subject"] : null);
            state['subject'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        isDeleted: function(val, state) {
            context["field"] = "isDeleted";
            context["metadata"] = (objectMetadata ? objectMetadata["isDeleted"] : null);
            state['isDeleted'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        customerId: function(val, state) {
            context["field"] = "customerId";
            context["metadata"] = (objectMetadata ? objectMetadata["customerId"] : null);
            state['customerId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        branchId: function(val, state) {
            context["field"] = "branchId";
            context["metadata"] = (objectMetadata ? objectMetadata["branchId"] : null);
            state['branchId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        createdby: function(val, state) {
            context["field"] = "createdby";
            context["metadata"] = (objectMetadata ? objectMetadata["createdby"] : null);
            state['createdby'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        modifyby: function(val, state) {
            context["field"] = "modifyby";
            context["metadata"] = (objectMetadata ? objectMetadata["modifyby"] : null);
            state['modifyby'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageId: function(val, state) {
            context["field"] = "messageId";
            context["metadata"] = (objectMetadata ? objectMetadata["messageId"] : null);
            state['messageId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageDetailId: function(val, state) {
            context["field"] = "messageDetailId";
            context["metadata"] = (objectMetadata ? objectMetadata["messageDetailId"] : null);
            state['messageDetailId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageStatus: function(val, state) {
            context["field"] = "messageStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["messageStatus"] : null);
            state['messageStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        hasAttachmentsFlag: function(val, state) {
            context["field"] = "hasAttachmentsFlag";
            context["metadata"] = (objectMetadata ? objectMetadata["hasAttachmentsFlag"] : null);
            state['hasAttachmentsFlag'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        createdByMail: function(val, state) {
            context["field"] = "createdByMail";
            context["metadata"] = (objectMetadata ? objectMetadata["createdByMail"] : null);
            state['createdByMail'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        createdByName: function(val, state) {
            context["field"] = "createdByName";
            context["metadata"] = (objectMetadata ? objectMetadata["createdByName"] : null);
            state['createdByName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageContent: function(val, state) {
            context["field"] = "messageContent";
            context["metadata"] = (objectMetadata ? objectMetadata["messageContent"] : null);
            state['messageContent'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageOwner: function(val, state) {
            context["field"] = "messageOwner";
            context["metadata"] = (objectMetadata ? objectMetadata["messageOwner"] : null);
            state['messageOwner'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        isReadByCustomer: function(val, state) {
            context["field"] = "isReadByCustomer";
            context["metadata"] = (objectMetadata ? objectMetadata["isReadByCustomer"] : null);
            state['isReadByCustomer'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        isReadByBank: function(val, state) {
            context["field"] = "isReadByBank";
            context["metadata"] = (objectMetadata ? objectMetadata["isReadByBank"] : null);
            state['isReadByBank'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        fileType: function(val, state) {
            context["field"] = "fileType";
            context["metadata"] = (objectMetadata ? objectMetadata["fileType"] : null);
            state['fileType'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        fileName: function(val, state) {
            context["field"] = "fileName";
            context["metadata"] = (objectMetadata ? objectMetadata["fileName"] : null);
            state['fileName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        attachmentContent: function(val, state) {
            context["field"] = "attachmentContent";
            context["metadata"] = (objectMetadata ? objectMetadata["attachmentContent"] : null);
            state['attachmentContent'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        attachmentId: function(val, state) {
            context["field"] = "attachmentId";
            context["metadata"] = (objectMetadata ? objectMetadata["attachmentId"] : null);
            state['attachmentId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        orderby: function(val, state) {
            context["field"] = "orderby";
            context["metadata"] = (objectMetadata ? objectMetadata["orderby"] : null);
            state['orderby'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        fileSize: function(val, state) {
            context["field"] = "fileSize";
            context["metadata"] = (objectMetadata ? objectMetadata["fileSize"] : null);
            state['fileSize'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageIds: function(val, state) {
            context["field"] = "messageIds";
            context["metadata"] = (objectMetadata ? objectMetadata["messageIds"] : null);
            state['messageIds'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        attachments: function(val, state) {
            context["field"] = "attachments";
            context["metadata"] = (objectMetadata ? objectMetadata["attachments"] : null);
            state['attachments'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        priority: function(val, state) {
            context["field"] = "priority";
            context["metadata"] = (objectMetadata ? objectMetadata["priority"] : null);
            state['priority'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        totalUnreadByBankCount: function(val, state) {
            context["field"] = "totalUnreadByBankCount";
            context["metadata"] = (objectMetadata ? objectMetadata["totalUnreadByBankCount"] : null);
            state['totalUnreadByBankCount'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        threadCreatedTs: function(val, state) {
            context["field"] = "threadCreatedTs";
            context["metadata"] = (objectMetadata ? objectMetadata["threadCreatedTs"] : null);
            state['threadCreatedTs'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        records: function(val, state) {
            context["field"] = "records";
            context["metadata"] = (objectMetadata ? objectMetadata["records"] : null);
            state['records'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        profileUserName: function(val, state) {
            context["field"] = "profileUserName";
            context["metadata"] = (objectMetadata ? objectMetadata["profileUserName"] : null);
            state['profileUserName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function MessageCategory(defaultValues) {
        var privateState = {};
        context["field"] = "categoryDesc";
        context["metadata"] = (objectMetadata ? objectMetadata["categoryDesc"] : null);
        privateState.categoryDesc = defaultValues ?
            (defaultValues["categoryDesc"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["categoryDesc"], context) :
                null) :
            null;

        context["field"] = "categoryId";
        context["metadata"] = (objectMetadata ? objectMetadata["categoryId"] : null);
        privateState.categoryId = defaultValues ?
            (defaultValues["categoryId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["categoryId"], context) :
                null) :
            null;

        context["field"] = "categoryName";
        context["metadata"] = (objectMetadata ? objectMetadata["categoryName"] : null);
        privateState.categoryName = defaultValues ?
            (defaultValues["categoryName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["categoryName"], context) :
                null) :
            null;

        context["field"] = "categoryTheme";
        context["metadata"] = (objectMetadata ? objectMetadata["categoryTheme"] : null);
        privateState.categoryTheme = defaultValues ?
            (defaultValues["categoryTheme"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["categoryTheme"], context) :
                null) :
            null;

        context["field"] = "companyId";
        context["metadata"] = (objectMetadata ? objectMetadata["companyId"] : null);
        privateState.companyId = defaultValues ?
            (defaultValues["companyId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["companyId"], context) :
                null) :
            null;

        context["field"] = "createdTs";
        context["metadata"] = (objectMetadata ? objectMetadata["createdTs"] : null);
        privateState.createdTs = defaultValues ?
            (defaultValues["createdTs"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["createdTs"], context) :
                null) :
            null;

        context["field"] = "modifiedTs";
        context["metadata"] = (objectMetadata ? objectMetadata["modifiedTs"] : null);
        privateState.modifiedTs = defaultValues ?
            (defaultValues["modifiedTs"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["modifiedTs"], context) :
                null) :
            null;

        context["field"] = "userId";
        context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
        privateState.userId = defaultValues ?
            (defaultValues["userId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userId"], context) :
                null) :
            null;

        context["field"] = "filter";
        context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
        privateState.filter = defaultValues ?
            (defaultValues["filter"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["filter"], context) :
                null) :
            null;

        context["field"] = "subject";
        context["metadata"] = (objectMetadata ? objectMetadata["subject"] : null);
        privateState.subject = defaultValues ?
            (defaultValues["subject"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["subject"], context) :
                null) :
            null;

        context["field"] = "isDeleted";
        context["metadata"] = (objectMetadata ? objectMetadata["isDeleted"] : null);
        privateState.isDeleted = defaultValues ?
            (defaultValues["isDeleted"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["isDeleted"], context) :
                null) :
            null;

        context["field"] = "customerId";
        context["metadata"] = (objectMetadata ? objectMetadata["customerId"] : null);
        privateState.customerId = defaultValues ?
            (defaultValues["customerId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["customerId"], context) :
                null) :
            null;

        context["field"] = "branchId";
        context["metadata"] = (objectMetadata ? objectMetadata["branchId"] : null);
        privateState.branchId = defaultValues ?
            (defaultValues["branchId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["branchId"], context) :
                null) :
            null;

        context["field"] = "createdby";
        context["metadata"] = (objectMetadata ? objectMetadata["createdby"] : null);
        privateState.createdby = defaultValues ?
            (defaultValues["createdby"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["createdby"], context) :
                null) :
            null;

        context["field"] = "modifyby";
        context["metadata"] = (objectMetadata ? objectMetadata["modifyby"] : null);
        privateState.modifyby = defaultValues ?
            (defaultValues["modifyby"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["modifyby"], context) :
                null) :
            null;

        context["field"] = "messageId";
        context["metadata"] = (objectMetadata ? objectMetadata["messageId"] : null);
        privateState.messageId = defaultValues ?
            (defaultValues["messageId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageId"], context) :
                null) :
            null;

        context["field"] = "messageDetailId";
        context["metadata"] = (objectMetadata ? objectMetadata["messageDetailId"] : null);
        privateState.messageDetailId = defaultValues ?
            (defaultValues["messageDetailId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageDetailId"], context) :
                null) :
            null;

        context["field"] = "messageStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["messageStatus"] : null);
        privateState.messageStatus = defaultValues ?
            (defaultValues["messageStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageStatus"], context) :
                null) :
            null;

        context["field"] = "hasAttachmentsFlag";
        context["metadata"] = (objectMetadata ? objectMetadata["hasAttachmentsFlag"] : null);
        privateState.hasAttachmentsFlag = defaultValues ?
            (defaultValues["hasAttachmentsFlag"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["hasAttachmentsFlag"], context) :
                null) :
            null;

        context["field"] = "createdByMail";
        context["metadata"] = (objectMetadata ? objectMetadata["createdByMail"] : null);
        privateState.createdByMail = defaultValues ?
            (defaultValues["createdByMail"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["createdByMail"], context) :
                null) :
            null;

        context["field"] = "createdByName";
        context["metadata"] = (objectMetadata ? objectMetadata["createdByName"] : null);
        privateState.createdByName = defaultValues ?
            (defaultValues["createdByName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["createdByName"], context) :
                null) :
            null;

        context["field"] = "messageContent";
        context["metadata"] = (objectMetadata ? objectMetadata["messageContent"] : null);
        privateState.messageContent = defaultValues ?
            (defaultValues["messageContent"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageContent"], context) :
                null) :
            null;

        context["field"] = "messageOwner";
        context["metadata"] = (objectMetadata ? objectMetadata["messageOwner"] : null);
        privateState.messageOwner = defaultValues ?
            (defaultValues["messageOwner"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageOwner"], context) :
                null) :
            null;

        context["field"] = "isReadByCustomer";
        context["metadata"] = (objectMetadata ? objectMetadata["isReadByCustomer"] : null);
        privateState.isReadByCustomer = defaultValues ?
            (defaultValues["isReadByCustomer"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["isReadByCustomer"], context) :
                null) :
            null;

        context["field"] = "isReadByBank";
        context["metadata"] = (objectMetadata ? objectMetadata["isReadByBank"] : null);
        privateState.isReadByBank = defaultValues ?
            (defaultValues["isReadByBank"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["isReadByBank"], context) :
                null) :
            null;

        context["field"] = "fileType";
        context["metadata"] = (objectMetadata ? objectMetadata["fileType"] : null);
        privateState.fileType = defaultValues ?
            (defaultValues["fileType"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["fileType"], context) :
                null) :
            null;

        context["field"] = "fileName";
        context["metadata"] = (objectMetadata ? objectMetadata["fileName"] : null);
        privateState.fileName = defaultValues ?
            (defaultValues["fileName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["fileName"], context) :
                null) :
            null;

        context["field"] = "attachmentContent";
        context["metadata"] = (objectMetadata ? objectMetadata["attachmentContent"] : null);
        privateState.attachmentContent = defaultValues ?
            (defaultValues["attachmentContent"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["attachmentContent"], context) :
                null) :
            null;

        context["field"] = "attachmentId";
        context["metadata"] = (objectMetadata ? objectMetadata["attachmentId"] : null);
        privateState.attachmentId = defaultValues ?
            (defaultValues["attachmentId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["attachmentId"], context) :
                null) :
            null;

        context["field"] = "orderby";
        context["metadata"] = (objectMetadata ? objectMetadata["orderby"] : null);
        privateState.orderby = defaultValues ?
            (defaultValues["orderby"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["orderby"], context) :
                null) :
            null;

        context["field"] = "fileSize";
        context["metadata"] = (objectMetadata ? objectMetadata["fileSize"] : null);
        privateState.fileSize = defaultValues ?
            (defaultValues["fileSize"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["fileSize"], context) :
                null) :
            null;

        context["field"] = "messageIds";
        context["metadata"] = (objectMetadata ? objectMetadata["messageIds"] : null);
        privateState.messageIds = defaultValues ?
            (defaultValues["messageIds"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageIds"], context) :
                null) :
            null;

        context["field"] = "attachments";
        context["metadata"] = (objectMetadata ? objectMetadata["attachments"] : null);
        privateState.attachments = defaultValues ?
            (defaultValues["attachments"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["attachments"], context) :
                null) :
            null;

        context["field"] = "priority";
        context["metadata"] = (objectMetadata ? objectMetadata["priority"] : null);
        privateState.priority = defaultValues ?
            (defaultValues["priority"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["priority"], context) :
                null) :
            null;

        context["field"] = "totalUnreadByBankCount";
        context["metadata"] = (objectMetadata ? objectMetadata["totalUnreadByBankCount"] : null);
        privateState.totalUnreadByBankCount = defaultValues ?
            (defaultValues["totalUnreadByBankCount"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["totalUnreadByBankCount"], context) :
                null) :
            null;

        context["field"] = "threadCreatedTs";
        context["metadata"] = (objectMetadata ? objectMetadata["threadCreatedTs"] : null);
        privateState.threadCreatedTs = defaultValues ?
            (defaultValues["threadCreatedTs"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["threadCreatedTs"], context) :
                null) :
            null;

        context["field"] = "records";
        context["metadata"] = (objectMetadata ? objectMetadata["records"] : null);
        privateState.records = defaultValues ?
            (defaultValues["records"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["records"], context) :
                null) :
            null;

        context["field"] = "profileUserName";
        context["metadata"] = (objectMetadata ? objectMetadata["profileUserName"] : null);
        privateState.profileUserName = defaultValues ?
            (defaultValues["profileUserName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["profileUserName"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "categoryDesc": {
                get: function() {
                    context["field"] = "categoryDesc";
                    context["metadata"] = (objectMetadata ? objectMetadata["categoryDesc"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.categoryDesc, context);
                },
                set: function(val) {
                    setterFunctions['categoryDesc'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "categoryId": {
                get: function() {
                    context["field"] = "categoryId";
                    context["metadata"] = (objectMetadata ? objectMetadata["categoryId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.categoryId, context);
                },
                set: function(val) {
                    setterFunctions['categoryId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "categoryName": {
                get: function() {
                    context["field"] = "categoryName";
                    context["metadata"] = (objectMetadata ? objectMetadata["categoryName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.categoryName, context);
                },
                set: function(val) {
                    setterFunctions['categoryName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "categoryTheme": {
                get: function() {
                    context["field"] = "categoryTheme";
                    context["metadata"] = (objectMetadata ? objectMetadata["categoryTheme"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.categoryTheme, context);
                },
                set: function(val) {
                    setterFunctions['categoryTheme'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "companyId": {
                get: function() {
                    context["field"] = "companyId";
                    context["metadata"] = (objectMetadata ? objectMetadata["companyId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.companyId, context);
                },
                set: function(val) {
                    setterFunctions['companyId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "createdTs": {
                get: function() {
                    context["field"] = "createdTs";
                    context["metadata"] = (objectMetadata ? objectMetadata["createdTs"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.createdTs, context);
                },
                set: function(val) {
                    setterFunctions['createdTs'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "modifiedTs": {
                get: function() {
                    context["field"] = "modifiedTs";
                    context["metadata"] = (objectMetadata ? objectMetadata["modifiedTs"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.modifiedTs, context);
                },
                set: function(val) {
                    setterFunctions['modifiedTs'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "userId": {
                get: function() {
                    context["field"] = "userId";
                    context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userId, context);
                },
                set: function(val) {
                    setterFunctions['userId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "filter": {
                get: function() {
                    context["field"] = "filter";
                    context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.filter, context);
                },
                set: function(val) {
                    setterFunctions['filter'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "subject": {
                get: function() {
                    context["field"] = "subject";
                    context["metadata"] = (objectMetadata ? objectMetadata["subject"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.subject, context);
                },
                set: function(val) {
                    setterFunctions['subject'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "isDeleted": {
                get: function() {
                    context["field"] = "isDeleted";
                    context["metadata"] = (objectMetadata ? objectMetadata["isDeleted"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.isDeleted, context);
                },
                set: function(val) {
                    setterFunctions['isDeleted'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "customerId": {
                get: function() {
                    context["field"] = "customerId";
                    context["metadata"] = (objectMetadata ? objectMetadata["customerId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.customerId, context);
                },
                set: function(val) {
                    setterFunctions['customerId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "branchId": {
                get: function() {
                    context["field"] = "branchId";
                    context["metadata"] = (objectMetadata ? objectMetadata["branchId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.branchId, context);
                },
                set: function(val) {
                    setterFunctions['branchId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "createdby": {
                get: function() {
                    context["field"] = "createdby";
                    context["metadata"] = (objectMetadata ? objectMetadata["createdby"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.createdby, context);
                },
                set: function(val) {
                    setterFunctions['createdby'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "modifyby": {
                get: function() {
                    context["field"] = "modifyby";
                    context["metadata"] = (objectMetadata ? objectMetadata["modifyby"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.modifyby, context);
                },
                set: function(val) {
                    setterFunctions['modifyby'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "messageId": {
                get: function() {
                    context["field"] = "messageId";
                    context["metadata"] = (objectMetadata ? objectMetadata["messageId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.messageId, context);
                },
                set: function(val) {
                    setterFunctions['messageId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "messageDetailId": {
                get: function() {
                    context["field"] = "messageDetailId";
                    context["metadata"] = (objectMetadata ? objectMetadata["messageDetailId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.messageDetailId, context);
                },
                set: function(val) {
                    setterFunctions['messageDetailId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "messageStatus": {
                get: function() {
                    context["field"] = "messageStatus";
                    context["metadata"] = (objectMetadata ? objectMetadata["messageStatus"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.messageStatus, context);
                },
                set: function(val) {
                    setterFunctions['messageStatus'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "hasAttachmentsFlag": {
                get: function() {
                    context["field"] = "hasAttachmentsFlag";
                    context["metadata"] = (objectMetadata ? objectMetadata["hasAttachmentsFlag"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.hasAttachmentsFlag, context);
                },
                set: function(val) {
                    setterFunctions['hasAttachmentsFlag'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "createdByMail": {
                get: function() {
                    context["field"] = "createdByMail";
                    context["metadata"] = (objectMetadata ? objectMetadata["createdByMail"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.createdByMail, context);
                },
                set: function(val) {
                    setterFunctions['createdByMail'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "createdByName": {
                get: function() {
                    context["field"] = "createdByName";
                    context["metadata"] = (objectMetadata ? objectMetadata["createdByName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.createdByName, context);
                },
                set: function(val) {
                    setterFunctions['createdByName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "messageContent": {
                get: function() {
                    context["field"] = "messageContent";
                    context["metadata"] = (objectMetadata ? objectMetadata["messageContent"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.messageContent, context);
                },
                set: function(val) {
                    setterFunctions['messageContent'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "messageOwner": {
                get: function() {
                    context["field"] = "messageOwner";
                    context["metadata"] = (objectMetadata ? objectMetadata["messageOwner"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.messageOwner, context);
                },
                set: function(val) {
                    setterFunctions['messageOwner'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "isReadByCustomer": {
                get: function() {
                    context["field"] = "isReadByCustomer";
                    context["metadata"] = (objectMetadata ? objectMetadata["isReadByCustomer"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.isReadByCustomer, context);
                },
                set: function(val) {
                    setterFunctions['isReadByCustomer'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "isReadByBank": {
                get: function() {
                    context["field"] = "isReadByBank";
                    context["metadata"] = (objectMetadata ? objectMetadata["isReadByBank"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.isReadByBank, context);
                },
                set: function(val) {
                    setterFunctions['isReadByBank'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "fileType": {
                get: function() {
                    context["field"] = "fileType";
                    context["metadata"] = (objectMetadata ? objectMetadata["fileType"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.fileType, context);
                },
                set: function(val) {
                    setterFunctions['fileType'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "fileName": {
                get: function() {
                    context["field"] = "fileName";
                    context["metadata"] = (objectMetadata ? objectMetadata["fileName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.fileName, context);
                },
                set: function(val) {
                    setterFunctions['fileName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "attachmentContent": {
                get: function() {
                    context["field"] = "attachmentContent";
                    context["metadata"] = (objectMetadata ? objectMetadata["attachmentContent"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.attachmentContent, context);
                },
                set: function(val) {
                    setterFunctions['attachmentContent'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "attachmentId": {
                get: function() {
                    context["field"] = "attachmentId";
                    context["metadata"] = (objectMetadata ? objectMetadata["attachmentId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.attachmentId, context);
                },
                set: function(val) {
                    setterFunctions['attachmentId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "orderby": {
                get: function() {
                    context["field"] = "orderby";
                    context["metadata"] = (objectMetadata ? objectMetadata["orderby"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.orderby, context);
                },
                set: function(val) {
                    setterFunctions['orderby'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "fileSize": {
                get: function() {
                    context["field"] = "fileSize";
                    context["metadata"] = (objectMetadata ? objectMetadata["fileSize"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.fileSize, context);
                },
                set: function(val) {
                    setterFunctions['fileSize'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "messageIds": {
                get: function() {
                    context["field"] = "messageIds";
                    context["metadata"] = (objectMetadata ? objectMetadata["messageIds"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.messageIds, context);
                },
                set: function(val) {
                    setterFunctions['messageIds'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "attachments": {
                get: function() {
                    context["field"] = "attachments";
                    context["metadata"] = (objectMetadata ? objectMetadata["attachments"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.attachments, context);
                },
                set: function(val) {
                    setterFunctions['attachments'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "priority": {
                get: function() {
                    context["field"] = "priority";
                    context["metadata"] = (objectMetadata ? objectMetadata["priority"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.priority, context);
                },
                set: function(val) {
                    setterFunctions['priority'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "totalUnreadByBankCount": {
                get: function() {
                    context["field"] = "totalUnreadByBankCount";
                    context["metadata"] = (objectMetadata ? objectMetadata["totalUnreadByBankCount"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.totalUnreadByBankCount, context);
                },
                set: function(val) {
                    setterFunctions['totalUnreadByBankCount'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "threadCreatedTs": {
                get: function() {
                    context["field"] = "threadCreatedTs";
                    context["metadata"] = (objectMetadata ? objectMetadata["threadCreatedTs"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.threadCreatedTs, context);
                },
                set: function(val) {
                    setterFunctions['threadCreatedTs'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "records": {
                get: function() {
                    context["field"] = "records";
                    context["metadata"] = (objectMetadata ? objectMetadata["records"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.records, context);
                },
                set: function(val) {
                    setterFunctions['records'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "profileUserName": {
                get: function() {
                    context["field"] = "profileUserName";
                    context["metadata"] = (objectMetadata ? objectMetadata["profileUserName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.profileUserName, context);
                },
                set: function(val) {
                    setterFunctions['profileUserName'].call(this, val, privateState);
                },
                enumerable: true,
            },
        });

        //converts model object to json object.
        this.toJsonInternal = function() {
            return Object.assign({}, privateState);
        };

        //overwrites object state with provided json value in argument.
        this.fromJsonInternal = function(value) {
            privateState.categoryDesc = value ? (value["categoryDesc"] ? value["categoryDesc"] : null) : null;
            privateState.categoryId = value ? (value["categoryId"] ? value["categoryId"] : null) : null;
            privateState.categoryName = value ? (value["categoryName"] ? value["categoryName"] : null) : null;
            privateState.categoryTheme = value ? (value["categoryTheme"] ? value["categoryTheme"] : null) : null;
            privateState.companyId = value ? (value["companyId"] ? value["companyId"] : null) : null;
            privateState.createdTs = value ? (value["createdTs"] ? value["createdTs"] : null) : null;
            privateState.modifiedTs = value ? (value["modifiedTs"] ? value["modifiedTs"] : null) : null;
            privateState.userId = value ? (value["userId"] ? value["userId"] : null) : null;
            privateState.filter = value ? (value["filter"] ? value["filter"] : null) : null;
            privateState.subject = value ? (value["subject"] ? value["subject"] : null) : null;
            privateState.isDeleted = value ? (value["isDeleted"] ? value["isDeleted"] : null) : null;
            privateState.customerId = value ? (value["customerId"] ? value["customerId"] : null) : null;
            privateState.branchId = value ? (value["branchId"] ? value["branchId"] : null) : null;
            privateState.createdby = value ? (value["createdby"] ? value["createdby"] : null) : null;
            privateState.modifyby = value ? (value["modifyby"] ? value["modifyby"] : null) : null;
            privateState.messageId = value ? (value["messageId"] ? value["messageId"] : null) : null;
            privateState.messageDetailId = value ? (value["messageDetailId"] ? value["messageDetailId"] : null) : null;
            privateState.messageStatus = value ? (value["messageStatus"] ? value["messageStatus"] : null) : null;
            privateState.hasAttachmentsFlag = value ? (value["hasAttachmentsFlag"] ? value["hasAttachmentsFlag"] : null) : null;
            privateState.createdByMail = value ? (value["createdByMail"] ? value["createdByMail"] : null) : null;
            privateState.createdByName = value ? (value["createdByName"] ? value["createdByName"] : null) : null;
            privateState.messageContent = value ? (value["messageContent"] ? value["messageContent"] : null) : null;
            privateState.messageOwner = value ? (value["messageOwner"] ? value["messageOwner"] : null) : null;
            privateState.isReadByCustomer = value ? (value["isReadByCustomer"] ? value["isReadByCustomer"] : null) : null;
            privateState.isReadByBank = value ? (value["isReadByBank"] ? value["isReadByBank"] : null) : null;
            privateState.fileType = value ? (value["fileType"] ? value["fileType"] : null) : null;
            privateState.fileName = value ? (value["fileName"] ? value["fileName"] : null) : null;
            privateState.attachmentContent = value ? (value["attachmentContent"] ? value["attachmentContent"] : null) : null;
            privateState.attachmentId = value ? (value["attachmentId"] ? value["attachmentId"] : null) : null;
            privateState.orderby = value ? (value["orderby"] ? value["orderby"] : null) : null;
            privateState.fileSize = value ? (value["fileSize"] ? value["fileSize"] : null) : null;
            privateState.messageIds = value ? (value["messageIds"] ? value["messageIds"] : null) : null;
            privateState.attachments = value ? (value["attachments"] ? value["attachments"] : null) : null;
            privateState.priority = value ? (value["priority"] ? value["priority"] : null) : null;
            privateState.totalUnreadByBankCount = value ? (value["totalUnreadByBankCount"] ? value["totalUnreadByBankCount"] : null) : null;
            privateState.threadCreatedTs = value ? (value["threadCreatedTs"] ? value["threadCreatedTs"] : null) : null;
            privateState.records = value ? (value["records"] ? value["records"] : null) : null;
            privateState.profileUserName = value ? (value["profileUserName"] ? value["profileUserName"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(MessageCategory);

    //Create new class level validator object
    BaseModel.Validator.call(MessageCategory);

    var registerValidatorBackup = MessageCategory.registerValidator;

    MessageCategory.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(MessageCategory.isValid(this, propName, val)) {
                    return setterBackup.apply(null, arguments);
                } else {
                    throw Error("Validation failed for " + propName + " : " + val);
                }
            }
            setterFunctions[arguments[0]].changed = true;
        }
        return registerValidatorBackup.apply(null, arguments);
    }

    //Extending Model for custom operations
    //For Operation 'getmessageentirethread' with service id 'bridb_messagedetail_get2810'
     MessageCategory.getmessageentirethread = function(params, onCompletion){
        return MessageCategory.customVerb('getmessageentirethread', params, onCompletion);
     };

    //For Operation 'getTrashpreviewMessages' with service id 'bridb_getPreviewTrashMessage5310'
     MessageCategory.getTrashpreviewMessages = function(params, onCompletion){
        return MessageCategory.customVerb('getTrashpreviewMessages', params, onCompletion);
     };

    //For Operation 'attachmentsInsert' with service id 'messageAttachmentInsert7067'
     MessageCategory.attachmentsInsert = function(params, onCompletion){
        return MessageCategory.customVerb('attachmentsInsert', params, onCompletion);
     };

    //For Operation 'userValidation' with service id 'bridb_customerenrolldetails_get1329'
     MessageCategory.userValidation = function(params, onCompletion){
        return MessageCategory.customVerb('userValidation', params, onCompletion);
     };

    //For Operation 'getoutboxpreviewMessages' with service id 'bridb_getPreviewOutboxMessages5246'
     MessageCategory.getoutboxpreviewMessages = function(params, onCompletion){
        return MessageCategory.customVerb('getoutboxpreviewMessages', params, onCompletion);
     };

    //For Operation 'getDraftpreviewMessages' with service id 'bridb_getPreviewDraftMessages6936'
     MessageCategory.getDraftpreviewMessages = function(params, onCompletion){
        return MessageCategory.customVerb('getDraftpreviewMessages', params, onCompletion);
     };

    //For Operation 'getMessageCategory' with service id 'bridb_messagecategory_get1495'
     MessageCategory.getMessageCategory = function(params, onCompletion){
        return MessageCategory.customVerb('getMessageCategory', params, onCompletion);
     };

    //For Operation 'createMessageDetail' with service id 'bridb_messagedetail_create7008'
     MessageCategory.createMessageDetail = function(params, onCompletion){
        return MessageCategory.customVerb('createMessageDetail', params, onCompletion);
     };

    //For Operation 'deleteMessageDetail' with service id 'messageDetailUpdate7119'
     MessageCategory.deleteMessageDetail = function(params, onCompletion){
        return MessageCategory.customVerb('deleteMessageDetail', params, onCompletion);
     };

    //For Operation 'updatemessageDetail' with service id 'bridb_messagedetail_update8768'
     MessageCategory.updatemessageDetail = function(params, onCompletion){
        return MessageCategory.customVerb('updatemessageDetail', params, onCompletion);
     };

    //For Operation 'updateattachment' with service id 'briattachments_messageattachment_update2242'
     MessageCategory.updateattachment = function(params, onCompletion){
        return MessageCategory.customVerb('updateattachment', params, onCompletion);
     };

    //For Operation 'getAdminOutboxPreview' with service id 'bridb_getAdminOutboxPreviewMessages3730'
     MessageCategory.getAdminOutboxPreview = function(params, onCompletion){
        return MessageCategory.customVerb('getAdminOutboxPreview', params, onCompletion);
     };

    //For Operation 'addattachment' with service id 'briattachments_messageattachment_create3315'
     MessageCategory.addattachment = function(params, onCompletion){
        return MessageCategory.customVerb('addattachment', params, onCompletion);
     };

    //For Operation 'deleteAttachmentDraft' with service id 'briattachments_messageattachment_delete3814'
     MessageCategory.deleteAttachmentDraft = function(params, onCompletion){
        return MessageCategory.customVerb('deleteAttachmentDraft', params, onCompletion);
     };

    //For Operation 'updatemessage' with service id 'bridb_message_update2683'
     MessageCategory.updatemessage = function(params, onCompletion){
        return MessageCategory.customVerb('updatemessage', params, onCompletion);
     };

    //For Operation 'createMessage' with service id 'bridb_message_create6624'
     MessageCategory.createMessage = function(params, onCompletion){
        return MessageCategory.customVerb('createMessage', params, onCompletion);
     };

    //For Operation 'getInboxpreviewMessages' with service id 'bridb_getPreviewInboxMessages5242'
     MessageCategory.getInboxpreviewMessages = function(params, onCompletion){
        return MessageCategory.customVerb('getInboxpreviewMessages', params, onCompletion);
     };

    //For Operation 'getAdminInboxPreview' with service id 'bridb_getAdminInboxPreviewMessages7685'
     MessageCategory.getAdminInboxPreview = function(params, onCompletion){
        return MessageCategory.customVerb('getAdminInboxPreview', params, onCompletion);
     };

    //For Operation 'getOutboxAdmin' with service id 'bridb_getAdminOutboxPreviewMessages7219'
     MessageCategory.getOutboxAdmin = function(params, onCompletion){
        return MessageCategory.customVerb('getOutboxAdmin', params, onCompletion);
     };

    //For Operation 'getattachment' with service id 'briattachments_messageattachment_get1821'
     MessageCategory.getattachment = function(params, onCompletion){
        return MessageCategory.customVerb('getattachment', params, onCompletion);
     };

    //For Operation 'deleteMessageEntireThread' with service id 'messageEntireThreadDelete6124'
     MessageCategory.deleteMessageEntireThread = function(params, onCompletion){
        return MessageCategory.customVerb('deleteMessageEntireThread', params, onCompletion);
     };

    var relations = [];

    MessageCategory.relations = relations;

    MessageCategory.prototype.isValid = function() {
        return MessageCategory.isValid(this);
    };

    MessageCategory.prototype.objModelName = "MessageCategory";
    MessageCategory.prototype.objServiceName = "Messages";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    MessageCategory.registerProcessors = function(options, successCallback, failureCallback) {

        if(!options) {
            options = {};
        }

        if(options && ((options["preProcessor"] && typeof(options["preProcessor"]) === "function") || !options["preProcessor"])) {
            preProcessorCallback = options["preProcessor"];
        }

        if(options && ((options["postProcessor"] && typeof(options["postProcessor"]) === "function") || !options["postProcessor"])) {
            postProcessorCallback = options["postProcessor"];
        }

        function metaDataSuccess(res) {
            objectMetadata = kony.mvc.util.ProcessorUtils.convertObjectMetadataToFieldMetadataMap(res);
            successCallback();
        }

        function metaDataFailure(err) {
            failureCallback(err);
        }

        kony.mvc.util.ProcessorUtils.getMetadataForObject("Messages", "MessageCategory", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    MessageCategory.clone = function(objectToClone) {
        var clonedObj = new MessageCategory();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return MessageCategory;
});