define([], function () {
  var hamburgerMenuItem = [
    {
      id: "Customer Maintanence",
      text: kony.i18n.getLocalizedString("i18n.BRI.CustomerMaintanence"),
      toolTip: kony.i18n.getLocalizedString("i18n.BRI.CustomerMaintanence"),
      isVisible: function () {
        return true;
      },
      icon: "accountHumburgerIcon.png",
      highlightIcon: "accHamburgerSelectedIcon.png",
      onClick: function () {
        var formToNavigate = new kony.mvc.Navigation("frmCustomerMaintanence");
        formToNavigate.navigate();
      },
      subMenu: {
        children: [],
      },
    },
    {
      id: "Email Template",
      text: kony.i18n.getLocalizedString("i18n.BRI.emailTemplate"),
      toolTip:  kony.i18n.getLocalizedString("i18n.BRI.emailTemplate"),
      onClick: function () {
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance()
          .getModuleManager()
          .getModule("AuthModule").presentationController;
        AuthPresenter.getEmailtemplate();
      },
      isVisible: function () {
        return true;
      },
      icon: "outboxbri.png",
      highlightIcon: "whitemailbri.png",
      subMenu: {
        children: [],
      },
    },
    {
      id: "Messages",
      text:  kony.i18n.getLocalizedString("i18n.BRI.Messages"),
      toolTip:  kony.i18n.getLocalizedString("i18n.BRI.Messages"),
      highlightIcon: "msgwhitebri.png",
      onClick: function () {
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance()
          .getModuleManager()
          .getModule("AuthModule").presentationController;
        var unreadCount = AuthPresenter.getCustomInfo("unreadCount");
        if (!unreadCount || unreadCount === "undefined") {
          AuthPresenter.inboxcount();
        }
      },
      isVisible: function () {
        return true;
      },
      icon: "messageHamburgerIcon.png",
      subMenu: {
        children: [
          {
            id: "Compose Message",
            text:  kony.i18n.getLocalizedString("18n.BRI.composeMessage"),
            toolTip: kony.i18n.getLocalizedString("18n.BRI.composeMessage"),
            onClick: function () {
              var formToNavigate = new kony.mvc.Navigation("frmMessages");
              formToNavigate.navigate();
            },
            isVisible: function () {
              return true;
            },
          },
          {
            id: "Inbox",
            text: kony.i18n.getLocalizedString("i18n.BRI.Inbox"),
            toolTip: kony.i18n.getLocalizedString("i18n.BRI.Inbox"),
            onClick: function () {
              var formToNavigate = new kony.mvc.Navigation("frmInboxMessages");
              formToNavigate.navigate();
            },
            isVisible: function () {
              return true;
            },
          },
          {
            id: "Outbox",
            text: kony.i18n.getLocalizedString("i18n.BRI.outbox"),
            toolTip: kony.i18n.getLocalizedString("i18n.BRI.outbox"),
            onClick: function () {
              var formToNavigate = new kony.mvc.Navigation("frmOutboxMessage");
              formToNavigate.navigate();
            },
            isVisible: function () {
              return true;
            },
          },
        ],
      },
    },
    {
      id: "Employee Management",
      text: kony.i18n.getLocalizedString("i18n.BRI.employeeManagement"),
      toolTip: kony.i18n.getLocalizedString("i18n.BRI.employeeManagement"),
      onClick: function () {
        var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance()
          .getModuleManager()
          .getModule("AuthModule").presentationController;
        AuthPresenter.navigateTo("frmAdminUsersList");
      },
      isVisible: function () {
        return true;
      },
      icon: "accountHumburgerIcon.png",
      highlightIcon: "accHamburgerSelectedIcon.png",
      subMenu: {
        children: [],
      },
    },
  ];
  return {
    config: hamburgerMenuItem,
  };
});
