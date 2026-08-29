/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "GetCustomerDetails", "objectService" : "CustomerDetailsObjService"};

    var setterFunctions = {
        userID: function(val, state) {
            context["field"] = "userID";
            context["metadata"] = (objectMetadata ? objectMetadata["userID"] : null);
            state['userID'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        id: function(val, state) {
            context["field"] = "id";
            context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
            state['id'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        customerID: function(val, state) {
            context["field"] = "customerID";
            context["metadata"] = (objectMetadata ? objectMetadata["customerID"] : null);
            state['customerID'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        firstName: function(val, state) {
            context["field"] = "firstName";
            context["metadata"] = (objectMetadata ? objectMetadata["firstName"] : null);
            state['firstName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        middleName: function(val, state) {
            context["field"] = "middleName";
            context["metadata"] = (objectMetadata ? objectMetadata["middleName"] : null);
            state['middleName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        lastName: function(val, state) {
            context["field"] = "lastName";
            context["metadata"] = (objectMetadata ? objectMetadata["lastName"] : null);
            state['lastName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        fullName: function(val, state) {
            context["field"] = "fullName";
            context["metadata"] = (objectMetadata ? objectMetadata["fullName"] : null);
            state['fullName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        gender: function(val, state) {
            context["field"] = "gender";
            context["metadata"] = (objectMetadata ? objectMetadata["gender"] : null);
            state['gender'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        dateOfBirth: function(val, state) {
            context["field"] = "dateOfBirth";
            context["metadata"] = (objectMetadata ? objectMetadata["dateOfBirth"] : null);
            state['dateOfBirth'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        role: function(val, state) {
            context["field"] = "role";
            context["metadata"] = (objectMetadata ? objectMetadata["role"] : null);
            state['role'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        activeStatus: function(val, state) {
            context["field"] = "activeStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["activeStatus"] : null);
            state['activeStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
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
        loginAttempt: function(val, state) {
            context["field"] = "loginAttempt";
            context["metadata"] = (objectMetadata ? objectMetadata["loginAttempt"] : null);
            state['loginAttempt'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        filter: function(val, state) {
            context["field"] = "filter";
            context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
            state['filter'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        makerCount: function(val, state) {
            context["field"] = "makerCount";
            context["metadata"] = (objectMetadata ? objectMetadata["makerCount"] : null);
            state['makerCount'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        checkerCount: function(val, state) {
            context["field"] = "checkerCount";
            context["metadata"] = (objectMetadata ? objectMetadata["checkerCount"] : null);
            state['checkerCount'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userRoleId: function(val, state) {
            context["field"] = "userRoleId";
            context["metadata"] = (objectMetadata ? objectMetadata["userRoleId"] : null);
            state['userRoleId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userMode: function(val, state) {
            context["field"] = "userMode";
            context["metadata"] = (objectMetadata ? objectMetadata["userMode"] : null);
            state['userMode'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        branchId: function(val, state) {
            context["field"] = "branchId";
            context["metadata"] = (objectMetadata ? objectMetadata["branchId"] : null);
            state['branchId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        companyId: function(val, state) {
            context["field"] = "companyId";
            context["metadata"] = (objectMetadata ? objectMetadata["companyId"] : null);
            state['companyId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        companyName: function(val, state) {
            context["field"] = "companyName";
            context["metadata"] = (objectMetadata ? objectMetadata["companyName"] : null);
            state['companyName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function GetCustomerDetails(defaultValues) {
        var privateState = {};
        context["field"] = "userID";
        context["metadata"] = (objectMetadata ? objectMetadata["userID"] : null);
        privateState.userID = defaultValues ?
            (defaultValues["userID"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userID"], context) :
                null) :
            null;

        context["field"] = "id";
        context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
        privateState.id = defaultValues ?
            (defaultValues["id"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["id"], context) :
                null) :
            null;

        context["field"] = "customerID";
        context["metadata"] = (objectMetadata ? objectMetadata["customerID"] : null);
        privateState.customerID = defaultValues ?
            (defaultValues["customerID"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["customerID"], context) :
                null) :
            null;

        context["field"] = "firstName";
        context["metadata"] = (objectMetadata ? objectMetadata["firstName"] : null);
        privateState.firstName = defaultValues ?
            (defaultValues["firstName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["firstName"], context) :
                null) :
            null;

        context["field"] = "middleName";
        context["metadata"] = (objectMetadata ? objectMetadata["middleName"] : null);
        privateState.middleName = defaultValues ?
            (defaultValues["middleName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["middleName"], context) :
                null) :
            null;

        context["field"] = "lastName";
        context["metadata"] = (objectMetadata ? objectMetadata["lastName"] : null);
        privateState.lastName = defaultValues ?
            (defaultValues["lastName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["lastName"], context) :
                null) :
            null;

        context["field"] = "fullName";
        context["metadata"] = (objectMetadata ? objectMetadata["fullName"] : null);
        privateState.fullName = defaultValues ?
            (defaultValues["fullName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["fullName"], context) :
                null) :
            null;

        context["field"] = "gender";
        context["metadata"] = (objectMetadata ? objectMetadata["gender"] : null);
        privateState.gender = defaultValues ?
            (defaultValues["gender"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["gender"], context) :
                null) :
            null;

        context["field"] = "dateOfBirth";
        context["metadata"] = (objectMetadata ? objectMetadata["dateOfBirth"] : null);
        privateState.dateOfBirth = defaultValues ?
            (defaultValues["dateOfBirth"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["dateOfBirth"], context) :
                null) :
            null;

        context["field"] = "role";
        context["metadata"] = (objectMetadata ? objectMetadata["role"] : null);
        privateState.role = defaultValues ?
            (defaultValues["role"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["role"], context) :
                null) :
            null;

        context["field"] = "activeStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["activeStatus"] : null);
        privateState.activeStatus = defaultValues ?
            (defaultValues["activeStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["activeStatus"], context) :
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

        context["field"] = "loginAttempt";
        context["metadata"] = (objectMetadata ? objectMetadata["loginAttempt"] : null);
        privateState.loginAttempt = defaultValues ?
            (defaultValues["loginAttempt"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["loginAttempt"], context) :
                null) :
            null;

        context["field"] = "filter";
        context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
        privateState.filter = defaultValues ?
            (defaultValues["filter"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["filter"], context) :
                null) :
            null;

        context["field"] = "makerCount";
        context["metadata"] = (objectMetadata ? objectMetadata["makerCount"] : null);
        privateState.makerCount = defaultValues ?
            (defaultValues["makerCount"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["makerCount"], context) :
                null) :
            null;

        context["field"] = "checkerCount";
        context["metadata"] = (objectMetadata ? objectMetadata["checkerCount"] : null);
        privateState.checkerCount = defaultValues ?
            (defaultValues["checkerCount"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["checkerCount"], context) :
                null) :
            null;

        context["field"] = "userRoleId";
        context["metadata"] = (objectMetadata ? objectMetadata["userRoleId"] : null);
        privateState.userRoleId = defaultValues ?
            (defaultValues["userRoleId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userRoleId"], context) :
                null) :
            null;

        context["field"] = "userMode";
        context["metadata"] = (objectMetadata ? objectMetadata["userMode"] : null);
        privateState.userMode = defaultValues ?
            (defaultValues["userMode"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userMode"], context) :
                null) :
            null;

        context["field"] = "branchId";
        context["metadata"] = (objectMetadata ? objectMetadata["branchId"] : null);
        privateState.branchId = defaultValues ?
            (defaultValues["branchId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["branchId"], context) :
                null) :
            null;

        context["field"] = "companyId";
        context["metadata"] = (objectMetadata ? objectMetadata["companyId"] : null);
        privateState.companyId = defaultValues ?
            (defaultValues["companyId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["companyId"], context) :
                null) :
            null;

        context["field"] = "companyName";
        context["metadata"] = (objectMetadata ? objectMetadata["companyName"] : null);
        privateState.companyName = defaultValues ?
            (defaultValues["companyName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["companyName"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "userID": {
                get: function() {
                    context["field"] = "userID";
                    context["metadata"] = (objectMetadata ? objectMetadata["userID"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userID, context);
                },
                set: function(val) {
                    setterFunctions['userID'].call(this, val, privateState);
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
            "firstName": {
                get: function() {
                    context["field"] = "firstName";
                    context["metadata"] = (objectMetadata ? objectMetadata["firstName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.firstName, context);
                },
                set: function(val) {
                    setterFunctions['firstName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "middleName": {
                get: function() {
                    context["field"] = "middleName";
                    context["metadata"] = (objectMetadata ? objectMetadata["middleName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.middleName, context);
                },
                set: function(val) {
                    setterFunctions['middleName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "lastName": {
                get: function() {
                    context["field"] = "lastName";
                    context["metadata"] = (objectMetadata ? objectMetadata["lastName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.lastName, context);
                },
                set: function(val) {
                    setterFunctions['lastName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "fullName": {
                get: function() {
                    context["field"] = "fullName";
                    context["metadata"] = (objectMetadata ? objectMetadata["fullName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.fullName, context);
                },
                set: function(val) {
                    setterFunctions['fullName'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "gender": {
                get: function() {
                    context["field"] = "gender";
                    context["metadata"] = (objectMetadata ? objectMetadata["gender"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.gender, context);
                },
                set: function(val) {
                    setterFunctions['gender'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "dateOfBirth": {
                get: function() {
                    context["field"] = "dateOfBirth";
                    context["metadata"] = (objectMetadata ? objectMetadata["dateOfBirth"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.dateOfBirth, context);
                },
                set: function(val) {
                    setterFunctions['dateOfBirth'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "role": {
                get: function() {
                    context["field"] = "role";
                    context["metadata"] = (objectMetadata ? objectMetadata["role"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.role, context);
                },
                set: function(val) {
                    setterFunctions['role'].call(this, val, privateState);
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
            "loginAttempt": {
                get: function() {
                    context["field"] = "loginAttempt";
                    context["metadata"] = (objectMetadata ? objectMetadata["loginAttempt"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.loginAttempt, context);
                },
                set: function(val) {
                    setterFunctions['loginAttempt'].call(this, val, privateState);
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
            "makerCount": {
                get: function() {
                    context["field"] = "makerCount";
                    context["metadata"] = (objectMetadata ? objectMetadata["makerCount"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.makerCount, context);
                },
                set: function(val) {
                    setterFunctions['makerCount'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "checkerCount": {
                get: function() {
                    context["field"] = "checkerCount";
                    context["metadata"] = (objectMetadata ? objectMetadata["checkerCount"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.checkerCount, context);
                },
                set: function(val) {
                    setterFunctions['checkerCount'].call(this, val, privateState);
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
            "userMode": {
                get: function() {
                    context["field"] = "userMode";
                    context["metadata"] = (objectMetadata ? objectMetadata["userMode"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userMode, context);
                },
                set: function(val) {
                    setterFunctions['userMode'].call(this, val, privateState);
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
            "companyName": {
                get: function() {
                    context["field"] = "companyName";
                    context["metadata"] = (objectMetadata ? objectMetadata["companyName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.companyName, context);
                },
                set: function(val) {
                    setterFunctions['companyName'].call(this, val, privateState);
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
            privateState.userID = value ? (value["userID"] ? value["userID"] : null) : null;
            privateState.id = value ? (value["id"] ? value["id"] : null) : null;
            privateState.customerID = value ? (value["customerID"] ? value["customerID"] : null) : null;
            privateState.firstName = value ? (value["firstName"] ? value["firstName"] : null) : null;
            privateState.middleName = value ? (value["middleName"] ? value["middleName"] : null) : null;
            privateState.lastName = value ? (value["lastName"] ? value["lastName"] : null) : null;
            privateState.fullName = value ? (value["fullName"] ? value["fullName"] : null) : null;
            privateState.gender = value ? (value["gender"] ? value["gender"] : null) : null;
            privateState.dateOfBirth = value ? (value["dateOfBirth"] ? value["dateOfBirth"] : null) : null;
            privateState.role = value ? (value["role"] ? value["role"] : null) : null;
            privateState.activeStatus = value ? (value["activeStatus"] ? value["activeStatus"] : null) : null;
            privateState.isSinglarityRegistered = value ? (value["isSinglarityRegistered"] ? value["isSinglarityRegistered"] : null) : null;
            privateState.isFirstTimeLogin = value ? (value["isFirstTimeLogin"] ? value["isFirstTimeLogin"] : null) : null;
            privateState.loginAttempt = value ? (value["loginAttempt"] ? value["loginAttempt"] : null) : null;
            privateState.filter = value ? (value["filter"] ? value["filter"] : null) : null;
            privateState.makerCount = value ? (value["makerCount"] ? value["makerCount"] : null) : null;
            privateState.checkerCount = value ? (value["checkerCount"] ? value["checkerCount"] : null) : null;
            privateState.userRoleId = value ? (value["userRoleId"] ? value["userRoleId"] : null) : null;
            privateState.userMode = value ? (value["userMode"] ? value["userMode"] : null) : null;
            privateState.branchId = value ? (value["branchId"] ? value["branchId"] : null) : null;
            privateState.companyId = value ? (value["companyId"] ? value["companyId"] : null) : null;
            privateState.companyName = value ? (value["companyName"] ? value["companyName"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(GetCustomerDetails);

    //Create new class level validator object
    BaseModel.Validator.call(GetCustomerDetails);

    var registerValidatorBackup = GetCustomerDetails.registerValidator;

    GetCustomerDetails.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(GetCustomerDetails.isValid(this, propName, val)) {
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
    //For Operation 'getUsersPrimaryDetails' with service id 'getUsersPrimaryDetails4758'
     GetCustomerDetails.getUsersPrimaryDetails = function(params, onCompletion){
        return GetCustomerDetails.customVerb('getUsersPrimaryDetails', params, onCompletion);
     };

    //For Operation 'getCustomerDetails' with service id 'getCustomerDetails5648'
     GetCustomerDetails.getCustomerDetails = function(params, onCompletion){
        return GetCustomerDetails.customVerb('getCustomerDetails', params, onCompletion);
     };

    var relations = [];

    GetCustomerDetails.relations = relations;

    GetCustomerDetails.prototype.isValid = function() {
        return GetCustomerDetails.isValid(this);
    };

    GetCustomerDetails.prototype.objModelName = "GetCustomerDetails";
    GetCustomerDetails.prototype.objServiceName = "CustomerDetailsObjService";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    GetCustomerDetails.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("CustomerDetailsObjService", "GetCustomerDetails", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    GetCustomerDetails.clone = function(objectToClone) {
        var clonedObj = new GetCustomerDetails();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return GetCustomerDetails;
});