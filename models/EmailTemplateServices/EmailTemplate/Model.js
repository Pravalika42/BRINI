/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "EmailTemplate", "objectService" : "EmailTemplateServices"};

    var setterFunctions = {
        id: function(val, state) {
            context["field"] = "id";
            context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
            state['id'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        templateName: function(val, state) {
            context["field"] = "templateName";
            context["metadata"] = (objectMetadata ? objectMetadata["templateName"] : null);
            state['templateName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        templateType: function(val, state) {
            context["field"] = "templateType";
            context["metadata"] = (objectMetadata ? objectMetadata["templateType"] : null);
            state['templateType'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        templateText: function(val, state) {
            context["field"] = "templateText";
            context["metadata"] = (objectMetadata ? objectMetadata["templateText"] : null);
            state['templateText'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        subject: function(val, state) {
            context["field"] = "subject";
            context["metadata"] = (objectMetadata ? objectMetadata["subject"] : null);
            state['subject'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        senderEmail: function(val, state) {
            context["field"] = "senderEmail";
            context["metadata"] = (objectMetadata ? objectMetadata["senderEmail"] : null);
            state['senderEmail'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        senderName: function(val, state) {
            context["field"] = "senderName";
            context["metadata"] = (objectMetadata ? objectMetadata["senderName"] : null);
            state['senderName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        companyId: function(val, state) {
            context["field"] = "companyId";
            context["metadata"] = (objectMetadata ? objectMetadata["companyId"] : null);
            state['companyId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        DefaultType: function(val, state) {
            context["field"] = "DefaultType";
            context["metadata"] = (objectMetadata ? objectMetadata["DefaultType"] : null);
            state['DefaultType'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        isDeleted: function(val, state) {
            context["field"] = "isDeleted";
            context["metadata"] = (objectMetadata ? objectMetadata["isDeleted"] : null);
            state['isDeleted'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        filter: function(val, state) {
            context["field"] = "filter";
            context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
            state['filter'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        email: function(val, state) {
            context["field"] = "email";
            context["metadata"] = (objectMetadata ? objectMetadata["email"] : null);
            state['email'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userId: function(val, state) {
            context["field"] = "userId";
            context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
            state['userId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        customerName: function(val, state) {
            context["field"] = "customerName";
            context["metadata"] = (objectMetadata ? objectMetadata["customerName"] : null);
            state['customerName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        displayName: function(val, state) {
            context["field"] = "displayName";
            context["metadata"] = (objectMetadata ? objectMetadata["displayName"] : null);
            state['displayName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function EmailTemplate(defaultValues) {
        var privateState = {};
        context["field"] = "id";
        context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
        privateState.id = defaultValues ?
            (defaultValues["id"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["id"], context) :
                null) :
            null;

        context["field"] = "templateName";
        context["metadata"] = (objectMetadata ? objectMetadata["templateName"] : null);
        privateState.templateName = defaultValues ?
            (defaultValues["templateName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["templateName"], context) :
                null) :
            null;

        context["field"] = "templateType";
        context["metadata"] = (objectMetadata ? objectMetadata["templateType"] : null);
        privateState.templateType = defaultValues ?
            (defaultValues["templateType"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["templateType"], context) :
                null) :
            null;

        context["field"] = "templateText";
        context["metadata"] = (objectMetadata ? objectMetadata["templateText"] : null);
        privateState.templateText = defaultValues ?
            (defaultValues["templateText"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["templateText"], context) :
                null) :
            null;

        context["field"] = "subject";
        context["metadata"] = (objectMetadata ? objectMetadata["subject"] : null);
        privateState.subject = defaultValues ?
            (defaultValues["subject"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["subject"], context) :
                null) :
            null;

        context["field"] = "senderEmail";
        context["metadata"] = (objectMetadata ? objectMetadata["senderEmail"] : null);
        privateState.senderEmail = defaultValues ?
            (defaultValues["senderEmail"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["senderEmail"], context) :
                null) :
            null;

        context["field"] = "senderName";
        context["metadata"] = (objectMetadata ? objectMetadata["senderName"] : null);
        privateState.senderName = defaultValues ?
            (defaultValues["senderName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["senderName"], context) :
                null) :
            null;

        context["field"] = "companyId";
        context["metadata"] = (objectMetadata ? objectMetadata["companyId"] : null);
        privateState.companyId = defaultValues ?
            (defaultValues["companyId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["companyId"], context) :
                null) :
            null;

        context["field"] = "DefaultType";
        context["metadata"] = (objectMetadata ? objectMetadata["DefaultType"] : null);
        privateState.DefaultType = defaultValues ?
            (defaultValues["DefaultType"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["DefaultType"], context) :
                null) :
            null;

        context["field"] = "isDeleted";
        context["metadata"] = (objectMetadata ? objectMetadata["isDeleted"] : null);
        privateState.isDeleted = defaultValues ?
            (defaultValues["isDeleted"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["isDeleted"], context) :
                null) :
            null;

        context["field"] = "filter";
        context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
        privateState.filter = defaultValues ?
            (defaultValues["filter"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["filter"], context) :
                null) :
            null;

        context["field"] = "email";
        context["metadata"] = (objectMetadata ? objectMetadata["email"] : null);
        privateState.email = defaultValues ?
            (defaultValues["email"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["email"], context) :
                null) :
            null;

        context["field"] = "userId";
        context["metadata"] = (objectMetadata ? objectMetadata["userId"] : null);
        privateState.userId = defaultValues ?
            (defaultValues["userId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userId"], context) :
                null) :
            null;

        context["field"] = "customerName";
        context["metadata"] = (objectMetadata ? objectMetadata["customerName"] : null);
        privateState.customerName = defaultValues ?
            (defaultValues["customerName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["customerName"], context) :
                null) :
            null;

        context["field"] = "displayName";
        context["metadata"] = (objectMetadata ? objectMetadata["displayName"] : null);
        privateState.displayName = defaultValues ?
            (defaultValues["displayName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["displayName"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "id": {
                get: function() {
                    context["field"] = "id";
                    context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.id, context);
                },
                set: function(val) {
                    setterFunctions['id'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "templateName": {
                get: function() {
                    context["field"] = "templateName";
                    context["metadata"] = (objectMetadata ? objectMetadata["templateName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.templateName, context);
                },
                set: function(val) {
                    setterFunctions['templateName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "templateType": {
                get: function() {
                    context["field"] = "templateType";
                    context["metadata"] = (objectMetadata ? objectMetadata["templateType"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.templateType, context);
                },
                set: function(val) {
                    setterFunctions['templateType'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "templateText": {
                get: function() {
                    context["field"] = "templateText";
                    context["metadata"] = (objectMetadata ? objectMetadata["templateText"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.templateText, context);
                },
                set: function(val) {
                    setterFunctions['templateText'].call(this, val, privateState);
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
            "senderEmail": {
                get: function() {
                    context["field"] = "senderEmail";
                    context["metadata"] = (objectMetadata ? objectMetadata["senderEmail"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.senderEmail, context);
                },
                set: function(val) {
                    setterFunctions['senderEmail'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "senderName": {
                get: function() {
                    context["field"] = "senderName";
                    context["metadata"] = (objectMetadata ? objectMetadata["senderName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.senderName, context);
                },
                set: function(val) {
                    setterFunctions['senderName'].call(this, val, privateState);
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
            "DefaultType": {
                get: function() {
                    context["field"] = "DefaultType";
                    context["metadata"] = (objectMetadata ? objectMetadata["DefaultType"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.DefaultType, context);
                },
                set: function(val) {
                    setterFunctions['DefaultType'].call(this, val, privateState);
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
            "email": {
                get: function() {
                    context["field"] = "email";
                    context["metadata"] = (objectMetadata ? objectMetadata["email"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.email, context);
                },
                set: function(val) {
                    setterFunctions['email'].call(this, val, privateState);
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
            "customerName": {
                get: function() {
                    context["field"] = "customerName";
                    context["metadata"] = (objectMetadata ? objectMetadata["customerName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.customerName, context);
                },
                set: function(val) {
                    setterFunctions['customerName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "displayName": {
                get: function() {
                    context["field"] = "displayName";
                    context["metadata"] = (objectMetadata ? objectMetadata["displayName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.displayName, context);
                },
                set: function(val) {
                    setterFunctions['displayName'].call(this, val, privateState);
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
            privateState.id = value ? (value["id"] ? value["id"] : null) : null;
            privateState.templateName = value ? (value["templateName"] ? value["templateName"] : null) : null;
            privateState.templateType = value ? (value["templateType"] ? value["templateType"] : null) : null;
            privateState.templateText = value ? (value["templateText"] ? value["templateText"] : null) : null;
            privateState.subject = value ? (value["subject"] ? value["subject"] : null) : null;
            privateState.senderEmail = value ? (value["senderEmail"] ? value["senderEmail"] : null) : null;
            privateState.senderName = value ? (value["senderName"] ? value["senderName"] : null) : null;
            privateState.companyId = value ? (value["companyId"] ? value["companyId"] : null) : null;
            privateState.DefaultType = value ? (value["DefaultType"] ? value["DefaultType"] : null) : null;
            privateState.isDeleted = value ? (value["isDeleted"] ? value["isDeleted"] : null) : null;
            privateState.filter = value ? (value["filter"] ? value["filter"] : null) : null;
            privateState.email = value ? (value["email"] ? value["email"] : null) : null;
            privateState.userId = value ? (value["userId"] ? value["userId"] : null) : null;
            privateState.customerName = value ? (value["customerName"] ? value["customerName"] : null) : null;
            privateState.displayName = value ? (value["displayName"] ? value["displayName"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(EmailTemplate);

    //Create new class level validator object
    BaseModel.Validator.call(EmailTemplate);

    var registerValidatorBackup = EmailTemplate.registerValidator;

    EmailTemplate.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(EmailTemplate.isValid(this, propName, val)) {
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
    //For Operation 'updateEmailTemplate' with service id 'bridb_emailtemplates_update7135'
     EmailTemplate.updateEmailTemplate = function(params, onCompletion){
        return EmailTemplate.customVerb('updateEmailTemplate', params, onCompletion);
     };

    //For Operation 'gettemplateType' with service id 'bridb_templatetype_get8913'
     EmailTemplate.gettemplateType = function(params, onCompletion){
        return EmailTemplate.customVerb('gettemplateType', params, onCompletion);
     };

    //For Operation 'deleteEmailTemplate' with service id 'bridb_emailtemplates_delete1634'
     EmailTemplate.deleteEmailTemplate = function(params, onCompletion){
        return EmailTemplate.customVerb('deleteEmailTemplate', params, onCompletion);
     };

    //For Operation 'createEmailTemplate' with service id 'bridb_emailtemplates_create9046'
     EmailTemplate.createEmailTemplate = function(params, onCompletion){
        return EmailTemplate.customVerb('createEmailTemplate', params, onCompletion);
     };

    //For Operation 'SendEmailCustomerMaintenance' with service id 'sendEmailCustomerMaintenance6608'
     EmailTemplate.SendEmailCustomerMaintenance = function(params, onCompletion){
        return EmailTemplate.customVerb('SendEmailCustomerMaintenance', params, onCompletion);
     };

    //For Operation 'getEmailTemplate' with service id 'getEmailTemplate8501'
     EmailTemplate.getEmailTemplate = function(params, onCompletion){
        return EmailTemplate.customVerb('getEmailTemplate', params, onCompletion);
     };

    //For Operation 'sendTestMail' with service id 'sendEmail4608'
     EmailTemplate.sendTestMail = function(params, onCompletion){
        return EmailTemplate.customVerb('sendTestMail', params, onCompletion);
     };

    var relations = [];

    EmailTemplate.relations = relations;

    EmailTemplate.prototype.isValid = function() {
        return EmailTemplate.isValid(this);
    };

    EmailTemplate.prototype.objModelName = "EmailTemplate";
    EmailTemplate.prototype.objServiceName = "EmailTemplateServices";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    EmailTemplate.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("EmailTemplateServices", "EmailTemplate", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    EmailTemplate.clone = function(objectToClone) {
        var clonedObj = new EmailTemplate();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return EmailTemplate;
});