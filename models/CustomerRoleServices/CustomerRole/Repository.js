define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function CustomerRoleRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	CustomerRoleRepository.prototype = Object.create(BaseRepository.prototype);
	CustomerRoleRepository.prototype.constructor = CustomerRoleRepository;

	//For Operation 'getRolesDetails' with service id 'bridb_userrole_get5951'
	CustomerRoleRepository.prototype.getRolesDetails = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('getRolesDetails', params, onCompletion);
	};

	//For Operation 'updateMakerChecker' with service id 'userRoleAssignment5260'
	CustomerRoleRepository.prototype.updateMakerChecker = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('updateMakerChecker', params, onCompletion);
	};

	//For Operation 'updateUserCountDetail' with service id 'updateUserCountDetail2239'
	CustomerRoleRepository.prototype.updateUserCountDetail = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('updateUserCountDetail', params, onCompletion);
	};

	//For Operation 'insertuserchangerolelog' with service id 'bridb_userrolechangelog_create4566'
	CustomerRoleRepository.prototype.insertuserchangerolelog = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('insertuserchangerolelog', params, onCompletion);
	};

	//For Operation 'getEnrolledDetails' with service id 'getEnrollDetails6162'
	CustomerRoleRepository.prototype.getEnrolledDetails = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('getEnrolledDetails', params, onCompletion);
	};

	//For Operation 'getUserCountDetail' with service id 'getUserCountDetail2346'
	CustomerRoleRepository.prototype.getUserCountDetail = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('getUserCountDetail', params, onCompletion);
	};

	//For Operation 'updateUserStatus' with service id 'userStatusService4984'
	CustomerRoleRepository.prototype.updateUserStatus = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('updateUserStatus', params, onCompletion);
	};

	//For Operation 'updateEnrolldetail' with service id 'updateEnrollStatus6581'
	CustomerRoleRepository.prototype.updateEnrolldetail = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('updateEnrolldetail', params, onCompletion);
	};

	//For Operation 'enforceSingleUserMode' with service id 'enforceSingleUserMode9103'
	CustomerRoleRepository.prototype.enforceSingleUserMode = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('enforceSingleUserMode', params, onCompletion);
	};

	//For Operation 'userModeTransition' with service id 'userModeTransition2960'
	CustomerRoleRepository.prototype.userModeTransition = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('userModeTransition', params, onCompletion);
	};

	//For Operation 'expireUsersService' with service id 'expireUsersService2462'
	CustomerRoleRepository.prototype.expireUsersService = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('expireUsersService', params, onCompletion);
	};

	//For Operation 'insertUserCountDetail' with service id 'bridb_usercountdetail_create3669'
	CustomerRoleRepository.prototype.insertUserCountDetail = function(params, onCompletion){
		return CustomerRoleRepository.prototype.customVerb('insertUserCountDetail', params, onCompletion);
	};

	return CustomerRoleRepository;
})