define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function secureMessageRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	secureMessageRepository.prototype = Object.create(BaseRepository.prototype);
	secureMessageRepository.prototype.constructor = secureMessageRepository;

	//For Operation 'getDraftMessages' with service id 'getDraftMessages6596'
	secureMessageRepository.prototype.getDraftMessages = function(params, onCompletion){
		return secureMessageRepository.prototype.customVerb('getDraftMessages', params, onCompletion);
	};

	//For Operation 'deleteInboxorOutboxMessages' with service id 'deleteInboxorOutboxMessages7961'
	secureMessageRepository.prototype.deleteInboxorOutboxMessages = function(params, onCompletion){
		return secureMessageRepository.prototype.customVerb('deleteInboxorOutboxMessages', params, onCompletion);
	};

	//For Operation 'getDeletedMessages' with service id 'getDeletedMessages4054'
	secureMessageRepository.prototype.getDeletedMessages = function(params, onCompletion){
		return secureMessageRepository.prototype.customVerb('getDeletedMessages', params, onCompletion);
	};

	//For Operation 'getInboxorOutboxMessages' with service id 'getInboxOrOutboxMessages8506'
	secureMessageRepository.prototype.getInboxorOutboxMessages = function(params, onCompletion){
		return secureMessageRepository.prototype.customVerb('getInboxorOutboxMessages', params, onCompletion);
	};

	//For Operation 'deleteDraftMessages' with service id 'deleteDraftMessages6490'
	secureMessageRepository.prototype.deleteDraftMessages = function(params, onCompletion){
		return secureMessageRepository.prototype.customVerb('deleteDraftMessages', params, onCompletion);
	};

	//For Operation 'updateMessages' with service id 'updateMessages4552'
	secureMessageRepository.prototype.updateMessages = function(params, onCompletion){
		return secureMessageRepository.prototype.customVerb('updateMessages', params, onCompletion);
	};

	//For Operation 'createMessage' with service id 'createSecureMessage4305'
	secureMessageRepository.prototype.createMessage = function(params, onCompletion){
		return secureMessageRepository.prototype.customVerb('createMessage', params, onCompletion);
	};

	return secureMessageRepository;
})