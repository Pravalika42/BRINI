/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"id": "id",
		"templateName": "templateName",
		"templateType": "templateType",
		"templateText": "templateText",
		"subject": "subject",
		"senderEmail": "senderEmail",
		"senderName": "senderName",
		"companyId": "companyId",
		"DefaultType": "DefaultType",
		"isDeleted": "isDeleted",
		"filter": "filter",
		"email": "email",
		"userId": "userId",
		"customerName": "customerName",
		"displayName": "displayName",
	};

	Object.freeze(mappings);

	var typings = {
		"id": "string",
		"templateName": "string",
		"templateType": "string",
		"templateText": "string",
		"subject": "string",
		"senderEmail": "string",
		"senderName": "string",
		"companyId": "string",
		"DefaultType": "string",
		"isDeleted": "string",
		"filter": "string",
		"email": "string",
		"userId": "string",
		"customerName": "string",
		"displayName": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"id",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "EmailTemplateServices",
		tableName: "EmailTemplate"
	};

	Object.freeze(config);

	return config;
})