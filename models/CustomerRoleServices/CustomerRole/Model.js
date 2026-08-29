/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "CustomerRole", "objectService" : "CustomerRoleServices"};

    var setterFunctions = {
        customerId: function(val, state) {
            context["field"] = "customerId";
            context["metadata"] = (objectMetadata ? objectMetadata["customerId"] : null);
            state['customerId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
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
        filter: function(val, state) {
            context["field"] = "filter";
            context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
            state['filter'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        id: function(val, state) {
            context["field"] = "id";
            context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
            state['id'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        address: function(val, state) {
            context["field"] = "address";
            context["metadata"] = (objectMetadata ? objectMetadata["address"] : null);
            state['address'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        email: function(val, state) {
            context["field"] = "email";
            context["metadata"] = (objectMetadata ? objectMetadata["email"] : null);
            state['email'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        phoneNumber: function(val, state) {
            context["field"] = "phoneNumber";
            context["metadata"] = (objectMetadata ? objectMetadata["phoneNumber"] : null);
            state['phoneNumber'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        enrollStatus: function(val, state) {
            context["field"] = "enrollStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["enrollStatus"] : null);
            state['enrollStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        fullName: function(val, state) {
            context["field"] = "fullName";
            context["metadata"] = (objectMetadata ? objectMetadata["fullName"] : null);
            state['fullName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        makerorChecker: function(val, state) {
            context["field"] = "makerorChecker";
            context["metadata"] = (objectMetadata ? objectMetadata["makerorChecker"] : null);
            state['makerorChecker'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        UserRoleName: function(val, state) {
            context["field"] = "UserRoleName";
            context["metadata"] = (objectMetadata ? objectMetadata["UserRoleName"] : null);
            state['UserRoleName'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userMode: function(val, state) {
            context["field"] = "userMode";
            context["metadata"] = (objectMetadata ? objectMetadata["userMode"] : null);
            state['userMode'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        top: function(val, state) {
            context["field"] = "top";
            context["metadata"] = (objectMetadata ? objectMetadata["top"] : null);
            state['top'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        signerCount: function(val, state) {
            context["field"] = "signerCount";
            context["metadata"] = (objectMetadata ? objectMetadata["signerCount"] : null);
            state['signerCount'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userID: function(val, state) {
            context["field"] = "userID";
            context["metadata"] = (objectMetadata ? objectMetadata["userID"] : null);
            state['userID'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        adminEmail: function(val, state) {
            context["field"] = "adminEmail";
            context["metadata"] = (objectMetadata ? objectMetadata["adminEmail"] : null);
            state['adminEmail'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        adminStatus: function(val, state) {
            context["field"] = "adminStatus";
            context["metadata"] = (objectMetadata ? objectMetadata["adminStatus"] : null);
            state['adminStatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        adminUserId: function(val, state) {
            context["field"] = "adminUserId";
            context["metadata"] = (objectMetadata ? objectMetadata["adminUserId"] : null);
            state['adminUserId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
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
        modifiedProfilefields: function(val, state) {
            context["field"] = "modifiedProfilefields";
            context["metadata"] = (objectMetadata ? objectMetadata["modifiedProfilefields"] : null);
            state['modifiedProfilefields'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        modifiedTs: function(val, state) {
            context["field"] = "modifiedTs";
            context["metadata"] = (objectMetadata ? objectMetadata["modifiedTs"] : null);
            state['modifiedTs'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userProfileemail: function(val, state) {
            context["field"] = "userProfileemail";
            context["metadata"] = (objectMetadata ? objectMetadata["userProfileemail"] : null);
            state['userProfileemail'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userProfilerole: function(val, state) {
            context["field"] = "userProfilerole";
            context["metadata"] = (objectMetadata ? objectMetadata["userProfilerole"] : null);
            state['userProfilerole'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        userProfilestatus: function(val, state) {
            context["field"] = "userProfilestatus";
            context["metadata"] = (objectMetadata ? objectMetadata["userProfilestatus"] : null);
            state['userProfilestatus'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
        idList: function(val, state) {
            context["field"] = "idList";
            context["metadata"] = (objectMetadata ? objectMetadata["idList"] : null);
            state['idList'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function CustomerRole(defaultValues) {
        var privateState = {};
        context["field"] = "customerId";
        context["metadata"] = (objectMetadata ? objectMetadata["customerId"] : null);
        privateState.customerId = defaultValues ?
            (defaultValues["customerId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["customerId"], context) :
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

        context["field"] = "filter";
        context["metadata"] = (objectMetadata ? objectMetadata["filter"] : null);
        privateState.filter = defaultValues ?
            (defaultValues["filter"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["filter"], context) :
                null) :
            null;

        context["field"] = "id";
        context["metadata"] = (objectMetadata ? objectMetadata["id"] : null);
        privateState.id = defaultValues ?
            (defaultValues["id"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["id"], context) :
                null) :
            null;

        context["field"] = "address";
        context["metadata"] = (objectMetadata ? objectMetadata["address"] : null);
        privateState.address = defaultValues ?
            (defaultValues["address"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["address"], context) :
                null) :
            null;

        context["field"] = "email";
        context["metadata"] = (objectMetadata ? objectMetadata["email"] : null);
        privateState.email = defaultValues ?
            (defaultValues["email"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["email"], context) :
                null) :
            null;

        context["field"] = "phoneNumber";
        context["metadata"] = (objectMetadata ? objectMetadata["phoneNumber"] : null);
        privateState.phoneNumber = defaultValues ?
            (defaultValues["phoneNumber"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["phoneNumber"], context) :
                null) :
            null;

        context["field"] = "enrollStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["enrollStatus"] : null);
        privateState.enrollStatus = defaultValues ?
            (defaultValues["enrollStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["enrollStatus"], context) :
                null) :
            null;

        context["field"] = "fullName";
        context["metadata"] = (objectMetadata ? objectMetadata["fullName"] : null);
        privateState.fullName = defaultValues ?
            (defaultValues["fullName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["fullName"], context) :
                null) :
            null;

        context["field"] = "makerorChecker";
        context["metadata"] = (objectMetadata ? objectMetadata["makerorChecker"] : null);
        privateState.makerorChecker = defaultValues ?
            (defaultValues["makerorChecker"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["makerorChecker"], context) :
                null) :
            null;

        context["field"] = "UserRoleName";
        context["metadata"] = (objectMetadata ? objectMetadata["UserRoleName"] : null);
        privateState.UserRoleName = defaultValues ?
            (defaultValues["UserRoleName"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["UserRoleName"], context) :
                null) :
            null;

        context["field"] = "userMode";
        context["metadata"] = (objectMetadata ? objectMetadata["userMode"] : null);
        privateState.userMode = defaultValues ?
            (defaultValues["userMode"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userMode"], context) :
                null) :
            null;

        context["field"] = "top";
        context["metadata"] = (objectMetadata ? objectMetadata["top"] : null);
        privateState.top = defaultValues ?
            (defaultValues["top"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["top"], context) :
                null) :
            null;

        context["field"] = "signerCount";
        context["metadata"] = (objectMetadata ? objectMetadata["signerCount"] : null);
        privateState.signerCount = defaultValues ?
            (defaultValues["signerCount"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["signerCount"], context) :
                null) :
            null;

        context["field"] = "userID";
        context["metadata"] = (objectMetadata ? objectMetadata["userID"] : null);
        privateState.userID = defaultValues ?
            (defaultValues["userID"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userID"], context) :
                null) :
            null;

        context["field"] = "adminEmail";
        context["metadata"] = (objectMetadata ? objectMetadata["adminEmail"] : null);
        privateState.adminEmail = defaultValues ?
            (defaultValues["adminEmail"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["adminEmail"], context) :
                null) :
            null;

        context["field"] = "adminStatus";
        context["metadata"] = (objectMetadata ? objectMetadata["adminStatus"] : null);
        privateState.adminStatus = defaultValues ?
            (defaultValues["adminStatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["adminStatus"], context) :
                null) :
            null;

        context["field"] = "adminUserId";
        context["metadata"] = (objectMetadata ? objectMetadata["adminUserId"] : null);
        privateState.adminUserId = defaultValues ?
            (defaultValues["adminUserId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["adminUserId"], context) :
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

        context["field"] = "modifiedProfilefields";
        context["metadata"] = (objectMetadata ? objectMetadata["modifiedProfilefields"] : null);
        privateState.modifiedProfilefields = defaultValues ?
            (defaultValues["modifiedProfilefields"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["modifiedProfilefields"], context) :
                null) :
            null;

        context["field"] = "modifiedTs";
        context["metadata"] = (objectMetadata ? objectMetadata["modifiedTs"] : null);
        privateState.modifiedTs = defaultValues ?
            (defaultValues["modifiedTs"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["modifiedTs"], context) :
                null) :
            null;

        context["field"] = "userProfileemail";
        context["metadata"] = (objectMetadata ? objectMetadata["userProfileemail"] : null);
        privateState.userProfileemail = defaultValues ?
            (defaultValues["userProfileemail"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userProfileemail"], context) :
                null) :
            null;

        context["field"] = "userProfilerole";
        context["metadata"] = (objectMetadata ? objectMetadata["userProfilerole"] : null);
        privateState.userProfilerole = defaultValues ?
            (defaultValues["userProfilerole"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userProfilerole"], context) :
                null) :
            null;

        context["field"] = "userProfilestatus";
        context["metadata"] = (objectMetadata ? objectMetadata["userProfilestatus"] : null);
        privateState.userProfilestatus = defaultValues ?
            (defaultValues["userProfilestatus"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["userProfilestatus"], context) :
                null) :
            null;

        context["field"] = "idList";
        context["metadata"] = (objectMetadata ? objectMetadata["idList"] : null);
        privateState.idList = defaultValues ?
            (defaultValues["idList"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["idList"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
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
            "address": {
                get: function() {
                    context["field"] = "address";
                    context["metadata"] = (objectMetadata ? objectMetadata["address"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.address, context);
                },
                set: function(val) {
                    setterFunctions['address'].call(this, val, privateState);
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
            "phoneNumber": {
                get: function() {
                    context["field"] = "phoneNumber";
                    context["metadata"] = (objectMetadata ? objectMetadata["phoneNumber"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.phoneNumber, context);
                },
                set: function(val) {
                    setterFunctions['phoneNumber'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "enrollStatus": {
                get: function() {
                    context["field"] = "enrollStatus";
                    context["metadata"] = (objectMetadata ? objectMetadata["enrollStatus"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.enrollStatus, context);
                },
                set: function(val) {
                    setterFunctions['enrollStatus'].call(this, val, privateState);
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
            "makerorChecker": {
                get: function() {
                    context["field"] = "makerorChecker";
                    context["metadata"] = (objectMetadata ? objectMetadata["makerorChecker"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.makerorChecker, context);
                },
                set: function(val) {
                    setterFunctions['makerorChecker'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "UserRoleName": {
                get: function() {
                    context["field"] = "UserRoleName";
                    context["metadata"] = (objectMetadata ? objectMetadata["UserRoleName"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.UserRoleName, context);
                },
                set: function(val) {
                    setterFunctions['UserRoleName'].call(this, val, privateState);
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
            "top": {
                get: function() {
                    context["field"] = "top";
                    context["metadata"] = (objectMetadata ? objectMetadata["top"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.top, context);
                },
                set: function(val) {
                    setterFunctions['top'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "signerCount": {
                get: function() {
                    context["field"] = "signerCount";
                    context["metadata"] = (objectMetadata ? objectMetadata["signerCount"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.signerCount, context);
                },
                set: function(val) {
                    setterFunctions['signerCount'].call(this, val, privateState);
                },
                enumerable: true,
            },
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
            "adminEmail": {
                get: function() {
                    context["field"] = "adminEmail";
                    context["metadata"] = (objectMetadata ? objectMetadata["adminEmail"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.adminEmail, context);
                },
                set: function(val) {
                    setterFunctions['adminEmail'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "adminStatus": {
                get: function() {
                    context["field"] = "adminStatus";
                    context["metadata"] = (objectMetadata ? objectMetadata["adminStatus"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.adminStatus, context);
                },
                set: function(val) {
                    setterFunctions['adminStatus'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "adminUserId": {
                get: function() {
                    context["field"] = "adminUserId";
                    context["metadata"] = (objectMetadata ? objectMetadata["adminUserId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.adminUserId, context);
                },
                set: function(val) {
                    setterFunctions['adminUserId'].call(this, val, privateState);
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
            "modifiedProfilefields": {
                get: function() {
                    context["field"] = "modifiedProfilefields";
                    context["metadata"] = (objectMetadata ? objectMetadata["modifiedProfilefields"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.modifiedProfilefields, context);
                },
                set: function(val) {
                    setterFunctions['modifiedProfilefields'].call(this, val, privateState);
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
            "userProfileemail": {
                get: function() {
                    context["field"] = "userProfileemail";
                    context["metadata"] = (objectMetadata ? objectMetadata["userProfileemail"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userProfileemail, context);
                },
                set: function(val) {
                    setterFunctions['userProfileemail'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "userProfilerole": {
                get: function() {
                    context["field"] = "userProfilerole";
                    context["metadata"] = (objectMetadata ? objectMetadata["userProfilerole"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userProfilerole, context);
                },
                set: function(val) {
                    setterFunctions['userProfilerole'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "userProfilestatus": {
                get: function() {
                    context["field"] = "userProfilestatus";
                    context["metadata"] = (objectMetadata ? objectMetadata["userProfilestatus"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.userProfilestatus, context);
                },
                set: function(val) {
                    setterFunctions['userProfilestatus'].call(this, val, privateState);
                },
                enumerable: true,
            },
            "idList": {
                get: function() {
                    context["field"] = "idList";
                    context["metadata"] = (objectMetadata ? objectMetadata["idList"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.idList, context);
                },
                set: function(val) {
                    setterFunctions['idList'].call(this, val, privateState);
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
            privateState.customerId = value ? (value["customerId"] ? value["customerId"] : null) : null;
            privateState.makerCount = value ? (value["makerCount"] ? value["makerCount"] : null) : null;
            privateState.checkerCount = value ? (value["checkerCount"] ? value["checkerCount"] : null) : null;
            privateState.filter = value ? (value["filter"] ? value["filter"] : null) : null;
            privateState.id = value ? (value["id"] ? value["id"] : null) : null;
            privateState.address = value ? (value["address"] ? value["address"] : null) : null;
            privateState.email = value ? (value["email"] ? value["email"] : null) : null;
            privateState.phoneNumber = value ? (value["phoneNumber"] ? value["phoneNumber"] : null) : null;
            privateState.enrollStatus = value ? (value["enrollStatus"] ? value["enrollStatus"] : null) : null;
            privateState.fullName = value ? (value["fullName"] ? value["fullName"] : null) : null;
            privateState.makerorChecker = value ? (value["makerorChecker"] ? value["makerorChecker"] : null) : null;
            privateState.UserRoleName = value ? (value["UserRoleName"] ? value["UserRoleName"] : null) : null;
            privateState.userMode = value ? (value["userMode"] ? value["userMode"] : null) : null;
            privateState.top = value ? (value["top"] ? value["top"] : null) : null;
            privateState.signerCount = value ? (value["signerCount"] ? value["signerCount"] : null) : null;
            privateState.userID = value ? (value["userID"] ? value["userID"] : null) : null;
            privateState.adminEmail = value ? (value["adminEmail"] ? value["adminEmail"] : null) : null;
            privateState.adminStatus = value ? (value["adminStatus"] ? value["adminStatus"] : null) : null;
            privateState.adminUserId = value ? (value["adminUserId"] ? value["adminUserId"] : null) : null;
            privateState.branchId = value ? (value["branchId"] ? value["branchId"] : null) : null;
            privateState.companyId = value ? (value["companyId"] ? value["companyId"] : null) : null;
            privateState.modifiedProfilefields = value ? (value["modifiedProfilefields"] ? value["modifiedProfilefields"] : null) : null;
            privateState.modifiedTs = value ? (value["modifiedTs"] ? value["modifiedTs"] : null) : null;
            privateState.userProfileemail = value ? (value["userProfileemail"] ? value["userProfileemail"] : null) : null;
            privateState.userProfilerole = value ? (value["userProfilerole"] ? value["userProfilerole"] : null) : null;
            privateState.userProfilestatus = value ? (value["userProfilestatus"] ? value["userProfilestatus"] : null) : null;
            privateState.idList = value ? (value["idList"] ? value["idList"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(CustomerRole);

    //Create new class level validator object
    BaseModel.Validator.call(CustomerRole);

    var registerValidatorBackup = CustomerRole.registerValidator;

    CustomerRole.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(CustomerRole.isValid(this, propName, val)) {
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
    //For Operation 'getRolesDetails' with service id 'bridb_userrole_get5951'
     CustomerRole.getRolesDetails = function(params, onCompletion){
        return CustomerRole.customVerb('getRolesDetails', params, onCompletion);
     };

    //For Operation 'updateMakerChecker' with service id 'userRoleAssignment5260'
     CustomerRole.updateMakerChecker = function(params, onCompletion){
        return CustomerRole.customVerb('updateMakerChecker', params, onCompletion);
     };

    //For Operation 'updateUserCountDetail' with service id 'updateUserCountDetail2239'
     CustomerRole.updateUserCountDetail = function(params, onCompletion){
        return CustomerRole.customVerb('updateUserCountDetail', params, onCompletion);
     };

    //For Operation 'insertuserchangerolelog' with service id 'bridb_userrolechangelog_create4566'
     CustomerRole.insertuserchangerolelog = function(params, onCompletion){
        return CustomerRole.customVerb('insertuserchangerolelog', params, onCompletion);
     };

    //For Operation 'getEnrolledDetails' with service id 'getEnrollDetails6162'
     CustomerRole.getEnrolledDetails = function(params, onCompletion){
        return CustomerRole.customVerb('getEnrolledDetails', params, onCompletion);
     };

    //For Operation 'getUserCountDetail' with service id 'getUserCountDetail2346'
     CustomerRole.getUserCountDetail = function(params, onCompletion){
        return CustomerRole.customVerb('getUserCountDetail', params, onCompletion);
     };

    //For Operation 'updateUserStatus' with service id 'userStatusService4984'
     CustomerRole.updateUserStatus = function(params, onCompletion){
        return CustomerRole.customVerb('updateUserStatus', params, onCompletion);
     };

    //For Operation 'updateEnrolldetail' with service id 'updateEnrollStatus6581'
     CustomerRole.updateEnrolldetail = function(params, onCompletion){
        return CustomerRole.customVerb('updateEnrolldetail', params, onCompletion);
     };

    //For Operation 'enforceSingleUserMode' with service id 'enforceSingleUserMode9103'
     CustomerRole.enforceSingleUserMode = function(params, onCompletion){
        return CustomerRole.customVerb('enforceSingleUserMode', params, onCompletion);
     };

    //For Operation 'userModeTransition' with service id 'userModeTransition2960'
     CustomerRole.userModeTransition = function(params, onCompletion){
        return CustomerRole.customVerb('userModeTransition', params, onCompletion);
     };

    //For Operation 'expireUsersService' with service id 'expireUsersService2462'
     CustomerRole.expireUsersService = function(params, onCompletion){
        return CustomerRole.customVerb('expireUsersService', params, onCompletion);
     };

    //For Operation 'insertUserCountDetail' with service id 'bridb_usercountdetail_create3669'
     CustomerRole.insertUserCountDetail = function(params, onCompletion){
        return CustomerRole.customVerb('insertUserCountDetail', params, onCompletion);
     };

    var relations = [];

    CustomerRole.relations = relations;

    CustomerRole.prototype.isValid = function() {
        return CustomerRole.isValid(this);
    };

    CustomerRole.prototype.objModelName = "CustomerRole";
    CustomerRole.prototype.objServiceName = "CustomerRoleServices";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    CustomerRole.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("CustomerRoleServices", "CustomerRole", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    CustomerRole.clone = function(objectToClone) {
        var clonedObj = new CustomerRole();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return CustomerRole;
});