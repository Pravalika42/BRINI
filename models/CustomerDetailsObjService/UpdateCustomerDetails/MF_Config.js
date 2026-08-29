/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"customerID": "customerID",
		"UserID": "UserID",
		"isSinglarityRegistered": "isSinglarityRegistered",
		"isFirstTimeLogin": "isFirstTimeLogin",
		"activeStatus": "activeStatus",
		"userRoleId": "userRoleId",
		"id": "id",
	};

	Object.freeze(mappings);

	var typings = {
		"customerID": "string",
		"UserID": "string",
		"isSinglarityRegistered": "string",
		"isFirstTimeLogin": "string",
		"activeStatus": "string",
		"userRoleId": "string",
		"id": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"customerID",
					"UserID",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "CustomerDetailsObjService",
		tableName: "UpdateCustomerDetails"
	};

	Object.freeze(config);

	return config;
})