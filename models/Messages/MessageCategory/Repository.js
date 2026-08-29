define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function MessageCategoryRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	MessageCategoryRepository.prototype = Object.create(BaseRepository.prototype);
	MessageCategoryRepository.prototype.constructor = MessageCategoryRepository;

	//For Operation 'getmessageentirethread' with service id 'bridb_messagedetail_get2810'
	MessageCategoryRepository.prototype.getmessageentirethread = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getmessageentirethread', params, onCompletion);
	};

	//For Operation 'getTrashpreviewMessages' with service id 'bridb_getPreviewTrashMessage5310'
	MessageCategoryRepository.prototype.getTrashpreviewMessages = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getTrashpreviewMessages', params, onCompletion);
	};

	//For Operation 'attachmentsInsert' with service id 'messageAttachmentInsert7067'
	MessageCategoryRepository.prototype.attachmentsInsert = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('attachmentsInsert', params, onCompletion);
	};

	//For Operation 'userValidation' with service id 'bridb_customerenrolldetails_get1329'
	MessageCategoryRepository.prototype.userValidation = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('userValidation', params, onCompletion);
	};

	//For Operation 'getoutboxpreviewMessages' with service id 'bridb_getPreviewOutboxMessages5246'
	MessageCategoryRepository.prototype.getoutboxpreviewMessages = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getoutboxpreviewMessages', params, onCompletion);
	};

	//For Operation 'getDraftpreviewMessages' with service id 'bridb_getPreviewDraftMessages6936'
	MessageCategoryRepository.prototype.getDraftpreviewMessages = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getDraftpreviewMessages', params, onCompletion);
	};

	//For Operation 'getMessageCategory' with service id 'bridb_messagecategory_get1495'
	MessageCategoryRepository.prototype.getMessageCategory = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getMessageCategory', params, onCompletion);
	};

	//For Operation 'createMessageDetail' with service id 'bridb_messagedetail_create7008'
	MessageCategoryRepository.prototype.createMessageDetail = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('createMessageDetail', params, onCompletion);
	};

	//For Operation 'deleteMessageDetail' with service id 'messageDetailUpdate7119'
	MessageCategoryRepository.prototype.deleteMessageDetail = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('deleteMessageDetail', params, onCompletion);
	};

	//For Operation 'updatemessageDetail' with service id 'bridb_messagedetail_update8768'
	MessageCategoryRepository.prototype.updatemessageDetail = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('updatemessageDetail', params, onCompletion);
	};

	//For Operation 'updateattachment' with service id 'briattachments_messageattachment_update2242'
	MessageCategoryRepository.prototype.updateattachment = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('updateattachment', params, onCompletion);
	};

	//For Operation 'getAdminOutboxPreview' with service id 'bridb_getAdminOutboxPreviewMessages3730'
	MessageCategoryRepository.prototype.getAdminOutboxPreview = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getAdminOutboxPreview', params, onCompletion);
	};

	//For Operation 'addattachment' with service id 'briattachments_messageattachment_create3315'
	MessageCategoryRepository.prototype.addattachment = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('addattachment', params, onCompletion);
	};

	//For Operation 'deleteAttachmentDraft' with service id 'briattachments_messageattachment_delete3814'
	MessageCategoryRepository.prototype.deleteAttachmentDraft = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('deleteAttachmentDraft', params, onCompletion);
	};

	//For Operation 'updatemessage' with service id 'bridb_message_update2683'
	MessageCategoryRepository.prototype.updatemessage = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('updatemessage', params, onCompletion);
	};

	//For Operation 'createMessage' with service id 'bridb_message_create6624'
	MessageCategoryRepository.prototype.createMessage = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('createMessage', params, onCompletion);
	};

	//For Operation 'getInboxpreviewMessages' with service id 'bridb_getPreviewInboxMessages5242'
	MessageCategoryRepository.prototype.getInboxpreviewMessages = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getInboxpreviewMessages', params, onCompletion);
	};

	//For Operation 'getAdminInboxPreview' with service id 'bridb_getAdminInboxPreviewMessages7685'
	MessageCategoryRepository.prototype.getAdminInboxPreview = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getAdminInboxPreview', params, onCompletion);
	};

	//For Operation 'getOutboxAdmin' with service id 'bridb_getAdminOutboxPreviewMessages7219'
	MessageCategoryRepository.prototype.getOutboxAdmin = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getOutboxAdmin', params, onCompletion);
	};

	//For Operation 'getattachment' with service id 'briattachments_messageattachment_get1821'
	MessageCategoryRepository.prototype.getattachment = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('getattachment', params, onCompletion);
	};

	//For Operation 'deleteMessageEntireThread' with service id 'messageEntireThreadDelete6124'
	MessageCategoryRepository.prototype.deleteMessageEntireThread = function(params, onCompletion){
		return MessageCategoryRepository.prototype.customVerb('deleteMessageEntireThread', params, onCompletion);
	};

	return MessageCategoryRepository;
})