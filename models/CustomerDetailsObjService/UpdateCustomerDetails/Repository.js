define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function UpdateCustomerDetailsRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	UpdateCustomerDetailsRepository.prototype = Object.create(BaseRepository.prototype);
	UpdateCustomerDetailsRepository.prototype.constructor = UpdateCustomerDetailsRepository;

	//For Operation 'updateCustomerDetails' with service id 'updateCustomerDetails4558'
	UpdateCustomerDetailsRepository.prototype.updateCustomerDetails = function(params, onCompletion){
		return UpdateCustomerDetailsRepository.prototype.customVerb('updateCustomerDetails', params, onCompletion);
	};

	return UpdateCustomerDetailsRepository;
})