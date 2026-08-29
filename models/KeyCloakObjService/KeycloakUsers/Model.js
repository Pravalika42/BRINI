/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
    var BaseModel = kony.mvc.Data.BaseModel;
    var preProcessorCallback;
    var postProcessorCallback;
    var objectMetadata;
    var context = {"object" : "KeycloakUsers", "objectService" : "KeyCloakObjService"};

    var setterFunctions = {
        keyCloakUserId: function(val, state) {
            context["field"] = "keyCloakUserId";
            context["metadata"] = (objectMetadata ? objectMetadata["keyCloakUserId"] : null);
            state['keyCloakUserId'] = kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, val, context);
        },
    };

    //Create the Model Class
    function KeycloakUsers(defaultValues) {
        var privateState = {};
        context["field"] = "keyCloakUserId";
        context["metadata"] = (objectMetadata ? objectMetadata["keyCloakUserId"] : null);
        privateState.keyCloakUserId = defaultValues ?
            (defaultValues["keyCloakUserId"] ?
                kony.mvc.util.ProcessorUtils.applyFunction(preProcessorCallback, defaultValues["keyCloakUserId"], context) :
                null) :
            null;


        //Using parent constructor to create other properties req. to kony sdk
        BaseModel.call(this);

        //Defining Getter/Setters
        Object.defineProperties(this, {
            "keyCloakUserId": {
                get: function() {
                    context["field"] = "keyCloakUserId";
                    context["metadata"] = (objectMetadata ? objectMetadata["keyCloakUserId"] : null);
                    return kony.mvc.util.ProcessorUtils.applyFunction(postProcessorCallback, privateState.keyCloakUserId, context);
                },
                set: function(val) {
                    setterFunctions['keyCloakUserId'].call(this, val, privateState);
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
            privateState.keyCloakUserId = value ? (value["keyCloakUserId"] ? value["keyCloakUserId"] : null) : null;
        };
    }

    //Setting BaseModel as Parent to this Model
    BaseModel.isParentOf(KeycloakUsers);

    //Create new class level validator object
    BaseModel.Validator.call(KeycloakUsers);

    var registerValidatorBackup = KeycloakUsers.registerValidator;

    KeycloakUsers.registerValidator = function() {
        var propName = arguments[0];
        if(!setterFunctions[propName].changed) {
            var setterBackup = setterFunctions[propName];
            setterFunctions[arguments[0]] = function() {
                if(KeycloakUsers.isValid(this, propName, val)) {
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
    //For Operation 'getKeycloakUsers' with service id 'fetchKeyCloakUsers5516'
     KeycloakUsers.getKeycloakUsers = function(params, onCompletion){
        return KeycloakUsers.customVerb('getKeycloakUsers', params, onCompletion);
     };

    //For Operation 'getKeycloakUserRole' with service id 'fetchKeyCloakUserRole6548'
     KeycloakUsers.getKeycloakUserRole = function(params, onCompletion){
        return KeycloakUsers.customVerb('getKeycloakUserRole', params, onCompletion);
     };

    var relations = [];

    KeycloakUsers.relations = relations;

    KeycloakUsers.prototype.isValid = function() {
        return KeycloakUsers.isValid(this);
    };

    KeycloakUsers.prototype.objModelName = "KeycloakUsers";
    KeycloakUsers.prototype.objServiceName = "KeyCloakObjService";

    /*This API allows registration of preprocessors and postprocessors for model.
     *It also fetches object metadata for object.
     *Options Supported
     *preProcessor  - preprocessor function for use with setters.
     *postProcessor - post processor callback for use with getters.
     *getFromServer - value set to true will fetch metadata from network else from cache.
     */
    KeycloakUsers.registerProcessors = function(options, successCallback, failureCallback) {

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

        kony.mvc.util.ProcessorUtils.getMetadataForObject("KeyCloakObjService", "KeycloakUsers", options, metaDataSuccess, metaDataFailure);
    };

    //clone the object provided in argument.
    KeycloakUsers.clone = function(objectToClone) {
        var clonedObj = new KeycloakUsers();
        clonedObj.fromJsonInternal(objectToClone.toJsonInternal());
        return clonedObj;
    };

    return KeycloakUsers;
});