/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"userID": "userID",
		"id": "id",
		"customerID": "customerID",
		"firstName": "firstName",
		"middleName": "middleName",
		"lastName": "lastName",
		"fullName": "fullName",
		"gender": "gender",
		"dateOfBirth": "dateOfBirth",
		"role": "role",
		"activeStatus": "activeStatus",
		"isSinglarityRegistered": "isSinglarityRegistered",
		"isFirstTimeLogin": "isFirstTimeLogin",
		"loginAttempt": "loginAttempt",
		"filter": "filter",
		"makerCount": "makerCount",
		"checkerCount": "checkerCount",
		"userRoleId": "userRoleId",
		"userMode": "userMode",
		"branchId": "branchId",
		"companyId": "companyId",
		"companyName": "companyName",
	};

	Object.freeze(mappings);

	var typings = {
		"userID": "string",
		"id": "number",
		"customerID": "string",
		"firstName": "string",
		"middleName": "string",
		"lastName": "string",
		"fullName": "string",
		"gender": "string",
		"dateOfBirth": "date",
		"role": "number",
		"activeStatus": "string",
		"isSinglarityRegistered": "string",
		"isFirstTimeLogin": "string",
		"loginAttempt": "string",
		"filter": "string",
		"makerCount": "string",
		"checkerCount": "string",
		"userRoleId": "string",
		"userMode": "string",
		"branchId": "string",
		"companyId": "string",
		"companyName": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"userID",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "CustomerDetailsObjService",
		tableName: "GetCustomerDetails"
	};

	Object.freeze(config);

	return config;
})