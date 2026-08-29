/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "secureMessage", "objectService" : "CreateMessage"};

    var setterFunctions = {
        message: function(val, state) {
            context["field"] = "message";
            context["metadata"] = (objectMetadata ? objectMetadata["message"] : null);
            state['message'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        subject: function(val, state) {
            context["field"] = "subject";
            context["metadata"] = (objectMetadata ? objectMetadata["subject"] : null);
            state['subject'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        parentMessageId: function(val, state) {
            context["field"] = "parentMessageId";
            context["metadata"] = (objectMetadata ? objectMetadata["parentMessageId"] : null);
            state['parentMessageId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        fromCustomerId: function(val, state) {
            context["field"] = "fromCustomerId";
            context["metadata"] = (objectMetadata ? objectMetadata["fromCustomerId"] : null);
            state['fromCustomerId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageStatus: function(val, state) {
            context["field"] = "messageStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["messageStatus"] : null);
            state['messageStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        toDepartmentId: function(val, state) {
            context["field"] = "toDepartmentId";
            context["metadata"] = (objectMetadata ? objectMetadata["toDepartmentId"] : null);
            state['toDepartmentId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        uploadId: function(val, state) {
            context["field"] = "uploadId";
            context["metadata"] = (objectMetadata ? objectMetadata["uploadId"] : null);
            state['uploadId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        uploadPath: function(val, state) {
            context["field"] = "uploadPath";
            context["metadata"] = (objectMetadata ? objectMetadata["uploadPath"] : null);
            state['uploadPath'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        id: function(val, state) {
            context["field"] = "id";
            context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
            state['id'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        status: function(val, state) {
            context["field"] = "status";
            context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
            state['status'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        transactionStatus: function(val, state) {
            context["field"] = "transactionStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["transactionStatus"] : null);
            state['transactionStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        category: function(val, state) {
            context["field"] = "category";
            context["metadata"] = (objectMetadata ? objectMetadata["category"] : null);
            state['category'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        customerId: function(val, state) {
            context["field"] = "customerId";
            context["metadata"] = (objectMetadata ? objectMetadata["customerId"] : null);
            state['customerId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        messageId: function(val, state) {
            context["field"] = "messageId";
            context["metadata"] = (objectMetadata ? objectMetadata["messageId"] : null);
            state['messageId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        infinityUser: function(val, state) {
            context["field"] = "infinityUser";
            context["metadata"] = (objectMetadata ? objectMetadata["infinityUser"] : null);
            state['infinityUser'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        email: function(val, state) {
            context["field"] = "email";
            context["metadata"] = (objectMetadata ? objectMetadata["email"] : null);
            state['email'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function secureMessage(defaultValues) {
        var privateState = {};
        context["field"] = "message";
        context["metadata"] = (objectMetadata ? objectMetadata["message"] : null);
        privateState.message = defaultValues ?
            (defaultValues["message"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["message"], context) :
                null) :
            null;

        context["field"] = "subject";
        context["metadata"] = (objectMetadata ? objectMetadata["subject"] : null);
        privateState.subject = defaultValues ?
            (defaultValues["subject"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["subject"], context) :
                null) :
            null;

        context["field"] = "parentMessageId";
        context["metadata"] = (objectMetadata ? objectMetadata["parentMessageId"] : null);
        privateState.parentMessageId = defaultValues ?
            (defaultValues["parentMessageId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["parentMessageId"], context) :
                null) :
            null;

        context["field"] = "fromCustomerId";
        context["metadata"] = (objectMetadata ? objectMetadata["fromCustomerId"] : null);
        privateState.fromCustomerId = defaultValues ?
            (defaultValues["fromCustomerId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["fromCustomerId"], context) :
                null) :
            null;

        context["field"] = "messageStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["messageStatus"] : null);
        privateState.messageStatus = defaultValues ?
            (defaultValues["messageStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageStatus"], context) :
                null) :
            null;

        context["field"] = "toDepartmentId";
        context["metadata"] = (objectMetadata ? objectMetadata["toDepartmentId"] : null);
        privateState.toDepartmentId = defaultValues ?
            (defaultValues["toDepartmentId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["toDepartmentId"], context) :
                null) :
            null;

        context["field"] = "uploadId";
        context["metadata"] = (objectMetadata ? objectMetadata["uploadId"] : null);
        privateState.uploadId = defaultValues ?
            (defaultValues["uploadId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["uploadId"], context) :
                null) :
            null;

        context["field"] = "uploadPath";
        context["metadata"] = (objectMetadata ? objectMetadata["uploadPath"] : null);
        privateState.uploadPath = defaultValues ?
            (defaultValues["uploadPath"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["uploadPath"], context) :
                null) :
            null;

        context["field"] = "id";
        context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
        privateState.id = defaultValues ?
            (defaultValues["id"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["id"], context) :
                null) :
            null;

        context["field"] = "status";
        context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
        privateState.status = defaultValues ?
            (defaultValues["status"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["status"], context) :
                null) :
            null;

        context["field"] = "transactionStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["transactionStatus"] : null);
        privateState.transactionStatus = defaultValues ?
            (defaultValues["transactionStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["transactionStatus"], context) :
                null) :
            null;

        context["field"] = "category";
        context["metadata"] = (objectMetadata ? objectMetadata["category"] : null);
        privateState.category = defaultValues ?
            (defaultValues["category"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["category"], context) :
                null) :
            null;

        context["field"] = "customerId";
        context["metadata"] = (objectMetadata ? objectMetadata["customerId"] : null);
        privateState.customerId = defaultValues ?
            (defaultValues["customerId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["customerId"], context) :
                null) :
            null;

        context["field"] = "messageId";
        context["metadata"] = (objectMetadata ? objectMetadata["messageId"] : null);
        privateState.messageId = defaultValues ?
            (defaultValues["messageId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["messageId"], context) :
                null) :
            null;

        context["field"] = "infinityUser";
        context["metadata"] = (objectMetadata ? objectMetadata["infinityUser"] : null);
        privateState.infinityUser = defaultValues ?
            (defaultValues["infinityUser"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["infinityUser"], context) :
                null) :
            null;

        context["field"] = "email";
        context["metadata"] = (objectMetadata ? objectMetadata["email"] : null);
        privateState.email = defaultValues ?
            (defaultValues["email"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["email"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "message": {
                get: function() {
                    context["field"] = "message";
                    context["metadata"] = (objectMetadata ? objectMetadata["message"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.message, context);
                },
                set: function(val) {
                    setterFunctions['message'].call(this, val, privateState);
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
            "parentMessageId": {
                get: function() {
                    context["field"] = "parentMessageId";
                    context["metadata"] = (objectMetadata ? objectMetadata["parentMessageId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.parentMessageId, context);
                },
                set: function(val) {
                    setterFunctions['parentMessageId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "fromCustomerId": {
                get: function() {
                    context["field"] = "fromCustomerId";
                    context["metadata"] = (objectMetadata ? objectMetadata["fromCustomerId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.fromCustomerId, context);
                },
                set: function(val) {
                    setterFunctions['fromCustomerId'].call(this, val, privateState);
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
            "toDepartmentId": {
                get: function() {
                    context["field"] = "toDepartmentId";
                    context["metadata"] = (objectMetadata ? objectMetadata["toDepartmentId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.toDepartmentId, context);
                },
                set: function(val) {
                    setterFunctions['toDepartmentId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "uploadId": {
                get: function() {
                    context["field"] = "uploadId";
                    context["metadata"] = (objectMetadata ? objectMetadata["uploadId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.uploadId, context);
                },
                set: function(val) {
                    setterFunctions['uploadId'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "uploadPath": {
                get: function() {
                    context["field"] = "uploadPath";
                    context["metadata"] = (objectMetadata ? objectMetadata["uploadPath"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.uploadPath, context);
                },
                set: function(val) {
                    setterFunctions['uploadPath'].call(this, val, privateState);
                },
                enumerable: true,
            },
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
            "status": {
                get: function() {
                    context["field"] = "status";
                    context["metadata"] = (objectMetadata ? objectMetadata["status"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.status, context);
                },
                set: function(val) {
                    setterFunctions['status'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "transactionStatus": {
                get: function() {
                    context["field"] = "transactionStatus";
                    context["metadata"] = (objectMetadata ? objectMetadata["transactionStatus"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.transactionStatus, context);
                },
                set: function(val) {
                    setterFunctions['transactionStatus'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "category": {
                get: function() {
                    context["field"] = "category";
                    context["metadata"] = (objectMetadata ? objectMetadata["category"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.category, context);
                },
                set: function(val) {
                    setterFunctions['category'].call(this, val, privateState);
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
            "infinityUser": {
                get: function() {
                    context["field"] = "infinityUser";
                    context["metadata"] = (objectMetadata ? objectMetadata["infinityUser"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.infinityUser, context);
                },
                set: function(val) {
                    setterFunctions['infinityUser'].call(this, val, privateState);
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
        });

        //converts model object to json object.
        this.toJsonInternal = function() {
            return Object.assign({}, privateState);
        };

        //overwrites object state with provided json value in argument.
        this.fromJsonInternal = function(value) {
            privateState.message = value ? (value["message"] ? value["message"] : null) : null;
            privateState.subject = value ? (value["subject"] ? value["subject"] : null) : null;
            privateState.parentMessageId = value ? (value["parentMessageId"] ? value["parentMessageId"] : null) : null;
            privateState.fromCustomerId = value ? (value["fromCustomerId"] ? value["fromCustomerId"] : null) : null;
            privateState.messageStatus = value ? (value["messageStatus"] ? value["messageStatus"] : null) : null;
            privateState.toDepartmentId = value ? (value["toDepartmentId"] ? value["toDepartmentId"] : null) : null;
            privateState.uploadId = value ? (value["uploadId"] ? value["uploadId"] : null) : null;
            privateState.uploadPath = value ? (value["uploadPath"] ? value["uploadPath"] : null) : null;
            privateState.id = value ? (value["id"] ? value["id"] : null) : null;
            privateState.status = value ? (value["status"] ? value["status"] : null) : null;
            privateState.transactionStatus = value ? (value["transactionStatus"] ? value["transactionStatus"] : null) : null;
            privateState.category = value ? (value["category"] ? value["category"] : null) : null;
            privateState.customerId = value ? (value["customerId"] ? value["customerId"] : null) : null;
            privateState.messageId = value ? (value["messageId"] ? value["messageId"] : null) : null;
            privateState.infinityUser = value ? (value["infinityUser"] ? value["infinityUser"] : null) : null;
            privateState.email = value ? (value["email"] ? value["email"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(secureMessage);

    //Create new class level validator object
    BaseModel.Validator.call(secureMessage);

    var registerValidatorBackup = secureMessage.registerValidator;

    secureMessage.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(secureMessage.isValid(this, propName, val)) {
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
    //For Operation 'getDraftMessages' with service id 'getDraftMessages6596'
     secureMessage.getDraftMessages = function(params, onCompletion){
        return secureMessage.customVerb('getDraftMessages', params, onCompletion);
     };

    //For Operation 'deleteInboxorOutboxMessages' with service id 'deleteInboxorOutboxMessages7961'
     secureMessage.deleteInboxorOutboxMessages = function(params, onCompletion){
        return secureMessage.customVerb('deleteInboxorOutboxMessages', params, onCompletion);
     };

    //For Operation 'getDeletedMessages' with service id 'getDeletedMessages4054'
     secureMessage.getDeletedMessages = function(params, onCompletion){
        return secureMessage.customVerb('getDeletedMessages', params, onCompletion);
     };

    //For Operation 'getInboxorOutboxMessages' with service id 'getInboxOrOutboxMessages8506'
     secureMessage.getInboxorOutboxMessages = function(params, onCompletion){
        return secureMessage.customVerb('getInboxorOutboxMessages', params, onCompletion);
     };

    //For Operation 'deleteDraftMessages' with service id 'deleteDraftMessages6490'
     secureMessage.deleteDraftMessages = function(params, onCompletion){
        return secureMessage.customVerb('deleteDraftMessages', params, onCompletion);
     };

    //For Operation 'updateMessages' with service id 'updateMessages4552'
     secureMessage.updateMessages = function(params, onCompletion){
        return secureMessage.customVerb('updateMessages', params, onCompletion);
     };

    //For Operation 'createMessage' with service id 'createSecureMessage4305'
     secureMessage.createMessage = function(params, onCompletion){
        return secureMessage.customVerb('createMessage', params, onCompletion);
     };

    var relations = [];

    secureMessage.relations = relations;

    secureMessage.prototype.isValid = function() {
        return secureMessage.isValid(this);
    };

    secureMessage.prototype.objModelName = "secureMessage";
    secureMessage.prototype.objServiceName = "CreateMessage";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    secureMessage.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("CreateMessage", "secureMessage", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    secureMessage.clone = function(objectToClone) {
        var clonedObj = new secureMessage();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return secureMessage;
});