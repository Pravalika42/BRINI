define(function() {

return {
    init: function(){
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
        var userinfo =  AuthPresenter.getCustomInfo("userinfo");
        this.view.lblProfileName.text = userinfo.username;
        this.bindActions();
    },
    bindActions: function() {
        var self = this;
        this.view.imgProfilePic.onTouchEnd = function() {
        var visiblity = self.view.flxDownPopup.isVisible;
        if(visiblity === true) {
            self.view.flxDownPopup.isVisible = false;
        } else if(visiblity === false) {
            self.view.flxDownPopup.isVisible = true;
        }
        self.view.forceLayout();
        };
        this.view.flxDownPopup.onTouchEnd = function() {
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
        AuthPresenter.doLogout();
        }
    },
};
});