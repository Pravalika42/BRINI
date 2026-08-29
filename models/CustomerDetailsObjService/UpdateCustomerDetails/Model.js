/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "UpdateCustomerDetails", "objectService" : "CustomerDetailsObjService"};

    var setterFunctions = {
        customerID: function(val, state) {
            context["field"] = "customerID";
            context["metadata"] = (objectMetadata ? objectMetadata["customerID"] : null);
            state['customerID'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        UserID: function(val, state) {
            context["field"] = "UserID";
            context["metadata"] = (objectMetadata ? objectMetadata["UserID"] : null);
            state['UserID'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        isSinglarityRegistered: function(val, state) {
            context["field"] = "isSinglarityRegistered";
            context["metadata"] = (objectMetadata ? objectMetadata["isSinglarityRegistered"] : null);
            state['isSinglarityRegistered'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        isFirstTimeLogin: function(val, state) {
            context["field"] = "isFirstTimeLogin";
            context["metadata"] = (objectMetadata ? objectMetadata["isFirstTimeLogin"] : null);
            state['isFirstTimeLogin'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        activeStatus: function(val, state) {
            context["field"] = "activeStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["activeStatus"] : null);
            state['activeStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userRoleId: function(val, state) {
            context["field"] = "userRoleId";
            context["metadata"] = (objectMetadata ? objectMetadata["userRoleId"] : null);
            state['userRoleId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        id: function(val, state) {
            context["field"] = "id";
            context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
            state['id'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function UpdateCustomerDetails(defaultValues) {
        var privateState = {};
        context["field"] = "customerID";
        context["metadata"] = (objectMetadata ? objectMetadata["customerID"] : null);
        privateState.customerID = defaultValues ?
            (defaultValues["customerID"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["customerID"], context) :
                null) :
            null;

        context["field"] = "UserID";
        context["metadata"] = (objectMetadata ? objectMetadata["UserID"] : null);
        privateState.UserID = defaultValues ?
            (defaultValues["UserID"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["UserID"], context) :
                null) :
            null;

        context["field"] = "isSinglarityRegistered";
        context["metadata"] = (objectMetadata ? objectMetadata["isSinglarityRegistered"] : null);
        privateState.isSinglarityRegistered = defaultValues ?
            (defaultValues["isSinglarityRegistered"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["isSinglarityRegistered"], context) :
                null) :
            null;

        context["field"] = "isFirstTimeLogin";
        context["metadata"] = (objectMetadata ? objectMetadata["isFirstTimeLogin"] : null);
        privateState.isFirstTimeLogin = defaultValues ?
            (defaultValues["isFirstTimeLogin"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["isFirstTimeLogin"], context) :
                null) :
            null;

        context["field"] = "activeStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["activeStatus"] : null);
        privateState.activeStatus = defaultValues ?
            (defaultValues["activeStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["activeStatus"], context) :
                null) :
            null;

        context["field"] = "userRoleId";
        context["metadata"] = (objectMetadata ? objectMetadata["userRoleId"] : null);
        privateState.userRoleId = defaultValues ?
            (defaultValues["userRoleId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userRoleId"], context) :
                null) :
            null;

        context["field"] = "id";
        context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
        privateState.id = defaultValues ?
            (defaultValues["id"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["id"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "customerID": {
                get: function() {
                    context["field"] = "customerID";
                    context["metadata"] = (objectMetadata ? objectMetadata["customerID"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.customerID, context);
                },
                set: function(val) {
                    setterFunctions['customerID'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "UserID": {
                get: function() {
                    context["field"] = "UserID";
                    context["metadata"] = (objectMetadata ? objectMetadata["UserID"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.UserID, context);
                },
                set: function(val) {
                    setterFunctions['UserID'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "isSinglarityRegistered": {
                get: function() {
                    context["field"] = "isSinglarityRegistered";
                    context["metadata"] = (objectMetadata ? objectMetadata["isSinglarityRegistered"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.isSinglarityRegistered, context);
                },
                set: function(val) {
                    setterFunctions['isSinglarityRegistered'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "isFirstTimeLogin": {
                get: function() {
                    context["field"] = "isFirstTimeLogin";
                    context["metadata"] = (objectMetadata ? objectMetadata["isFirstTimeLogin"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.isFirstTimeLogin, context);
                },
                set: function(val) {
                    setterFunctions['isFirstTimeLogin'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "activeStatus": {
                get: function() {
                    context["field"] = "activeStatus";
                    context["metadata"] = (objectMetadata ? objectMetadata["activeStatus"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.activeStatus, context);
                },
                set: function(val) {
                    setterFunctions['activeStatus'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "userRoleId": {
                get: function() {
                    context["field"] = "userRoleId";
                    context["metadata"] = (objectMetadata ? objectMetadata["userRoleId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userRoleId, context);
                },
                set: function(val) {
                    setterFunctions['userRoleId'].call(this, val, privateState);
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
        });

        //converts model object to json object.
        this.toJsonInternal = function() {
            return Object.assign({}, privateState);
        };

        //overwrites object state with provided json value in argument.
        this.fromJsonInternal = function(value) {
            privateState.customerID = value ? (value["customerID"] ? value["customerID"] : null) : null;
            privateState.UserID = value ? (value["UserID"] ? value["UserID"] : null) : null;
            privateState.isSinglarityRegistered = value ? (value["isSinglarityRegistered"] ? value["isSinglarityRegistered"] : null) : null;
            privateState.isFirstTimeLogin = value ? (value["isFirstTimeLogin"] ? value["isFirstTimeLogin"] : null) : null;
            privateState.activeStatus = value ? (value["activeStatus"] ? value["activeStatus"] : null) : null;
            privateState.userRoleId = value ? (value["userRoleId"] ? value["userRoleId"] : null) : null;
            privateState.id = value ? (value["id"] ? value["id"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(UpdateCustomerDetails);

    //Create new class level validator object
    BaseModel.Validator.call(UpdateCustomerDetails);

    var registerValidatorBackup = UpdateCustomerDetails.registerValidator;

    UpdateCustomerDetails.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(UpdateCustomerDetails.isValid(this, propName, val)) {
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
    //For Operation 'updateCustomerDetails' with service id 'updateCustomerDetails4558'
     UpdateCustomerDetails.updateCustomerDetails = function(params, onCompletion){
        return UpdateCustomerDetails.customVerb('updateCustomerDetails', params, onCompletion);
     };

    var relations = [];

    UpdateCustomerDetails.relations = relations;

    UpdateCustomerDetails.prototype.isValid = function() {
        return UpdateCustomerDetails.isValid(this);
    };

    UpdateCustomerDetails.prototype.objModelName = "UpdateCustomerDetails";
    UpdateCustomerDetails.prototype.objServiceName = "CustomerDetailsObjService";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    UpdateCustomerDetails.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("CustomerDetailsObjService", "UpdateCustomerDetails", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    UpdateCustomerDetails.clone = function(objectToClone) {
        var clonedObj = new UpdateCustomerDetails();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return UpdateCustomerDetails;
});