define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function EmailTemplateRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	EmailTemplateRepository.prototype = Object.create(BaseRepository.prototype);
	EmailTemplateRepository.prototype.constructor = EmailTemplateRepository;

	//For Operation 'updateEmailTemplate' with service id 'bridb_emailtemplates_update7135'
	EmailTemplateRepository.prototype.updateEmailTemplate = function(params, onCompletion){
		return EmailTemplateRepository.prototype.customVerb('updateEmailTemplate', params, onCompletion);
	};

	//For Operation 'gettemplateType' with service id 'bridb_templatetype_get8913'
	EmailTemplateRepository.prototype.gettemplateType = function(params, onCompletion){
		return EmailTemplateRepository.prototype.customVerb('gettemplateType', params, onCompletion);
	};

	//For Operation 'deleteEmailTemplate' with service id 'bridb_emailtemplates_delete1634'
	EmailTemplateRepository.prototype.deleteEmailTemplate = function(params, onCompletion){
		return EmailTemplateRepository.prototype.customVerb('deleteEmailTemplate', params, onCompletion);
	};

	//For Operation 'createEmailTemplate' with service id 'bridb_emailtemplates_create9046'
	EmailTemplateRepository.prototype.createEmailTemplate = function(params, onCompletion){
		return EmailTemplateRepository.prototype.customVerb('createEmailTemplate', params, onCompletion);
	};

	//For Operation 'SendEmailCustomerMaintenance' with service id 'sendEmailCustomerMaintenance6608'
	EmailTemplateRepository.prototype.SendEmailCustomerMaintenance = function(params, onCompletion){
		return EmailTemplateRepository.prototype.customVerb('SendEmailCustomerMaintenance', params, onCompletion);
	};

	//For Operation 'getEmailTemplate' with service id 'getEmailTemplate8501'
	EmailTemplateRepository.prototype.getEmailTemplate = function(params, onCompletion){
		return EmailTemplateRepository.prototype.customVerb('getEmailTemplate', params, onCompletion);
	};

	//For Operation 'sendTestMail' with service id 'sendEmail4608'
	EmailTemplateRepository.prototype.sendTestMail = function(params, onCompletion){
		return EmailTemplateRepository.prototype.customVerb('sendTestMail', params, onCompletion);
	};

	return EmailTemplateRepository;
})