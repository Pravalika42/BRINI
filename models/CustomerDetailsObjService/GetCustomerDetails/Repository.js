define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function GetCustomerDetailsRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	GetCustomerDetailsRepository.prototype = Object.create(BaseRepository.prototype);
	GetCustomerDetailsRepository.prototype.constructor = GetCustomerDetailsRepository;

	//For Operation 'getUsersPrimaryDetails' with service id 'getUsersPrimaryDetails4758'
	GetCustomerDetailsRepository.prototype.getUsersPrimaryDetails = function(params, onCompletion){
		return GetCustomerDetailsRepository.prototype.customVerb('getUsersPrimaryDetails', params, onCompletion);
	};

	//For Operation 'getCustomerDetails' with service id 'getCustomerDetails5648'
	GetCustomerDetailsRepository.prototype.getCustomerDetails = function(params, onCompletion){
		return GetCustomerDetailsRepository.prototype.customVerb('getCustomerDetails', params, onCompletion);
	};

	return GetCustomerDetailsRepository;
})