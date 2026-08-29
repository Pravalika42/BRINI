/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"message": "message",
		"subject": "subject",
		"parentMessageId": "parentMessageId",
		"fromCustomerId": "fromCustomerId",
		"messageStatus": "messageStatus",
		"toDepartmentId": "toDepartmentId",
		"uploadId": "uploadId",
		"uploadPath": "uploadPath",
		"id": "id",
		"status": "status",
		"transactionStatus": "transactionStatus",
		"category": "category",
		"customerId": "customerId",
		"messageId": "messageId",
		"infinityUser": "infinityUser",
		"email": "email",
	};

	Object.freeze(mappings);

	var typings = {
		"message": "string",
		"subject": "string",
		"parentMessageId": "string",
		"fromCustomerId": "string",
		"messageStatus": "string",
		"toDepartmentId": "string",
		"uploadId": "string",
		"uploadPath": "string",
		"id": "string",
		"status": "string",
		"transactionStatus": "string",
		"category": "string",
		"customerId": "string",
		"messageId": "string",
		"infinityUser": "string",
		"email": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"fromCustomerId",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "CreateMessage",
		tableName: "secureMessage"
	};

	Object.freeze(config);

	return config;
})