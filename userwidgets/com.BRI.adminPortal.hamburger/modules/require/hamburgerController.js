define([ 'HamburgerMenuItem'], function (HamburgerMenuItem) {
var MENU_CONTAINER = "flxHamburger";
var SAMPLE_MENU = "flxMenuItem";
var SAMPLE_SUB_MENU = "flxSubMenu";
var SAMPLE_SUB_MENU_ITEM = "flxSubMenuItem";
var activeMainMenuSkin = "sknLblFFFFFFBold14px";
var activeSubMenuLabelSkin = "sknLbl1078CABold14px";
var inactiveSubmenuLabelSkin = "sknLbl848484SemiBold14px";
var highlightedMenu = {};
	return {
   preShow: function(){
        this.generateMenu();
        this.collapseAll();
        this.highlightHamburgerMenu();
   },
   generateMenu: function () {
    var self = this;
    let widgets = this.view[MENU_CONTAINER].widgets();
    for (let i = 2; i < widgets.length; i++) {
      this.view[MENU_CONTAINER].remove(widgets[i]);
    }
    HamburgerMenuItem.config.forEach(function (hamburgerItem) {
      if (!hamburgerItem.isVisible || hamburgerItem.isVisible()) {
        var parentMenuView = self.getParentMenuItemView(hamburgerItem);
        var subMenuView = self.getSubMenuView(hamburgerItem);
        //Added for frame updations on Animation End 
        subMenuView.doLayout = function (widget) { }
        var imgArrow = parentMenuView.widgets()[2].widgets()[0];
        if (hamburgerItem.subMenu.children.length === 0) {
          parentMenuView.widgets()[2].isVisible = false; // Hide flx arrow if sub menu present
          imgArrow.isVisible = false;       
          self.view.forceLayout();
          parentMenuView.onClick = hamburgerItem.onClick;
        }
        else {
    parentMenuView.onClick = function () {
        if (hamburgerItem.onClick) {
            hamburgerItem.onClick();   // service call now fires 😌
        }
        self.toggle(subMenuView, imgArrow, parentMenuView);
    };
}
        self.view[MENU_CONTAINER].add(parentMenuView, subMenuView);
      }
    });
    //To hide the sample flxMainMenu and flxSubMenu in the component
     widgets[0].isVisible = false;
     widgets[1].isVisible = false;
     
  },
  getParentMenuItemView: function (hamburgerItem) {
    var parentMenuFlex = this.view[SAMPLE_MENU].clone(this.getPrefix(hamburgerItem.id));
    var childWidgets = parentMenuFlex.widgets();
      childWidgets[0].src = hamburgerItem.icon;
      childWidgets[1].text = (hamburgerItem.text);
    parentMenuFlex.isVisible = true;
    return parentMenuFlex;
  },
   getSubMenuView: function (hamburgerItem) {
    var self = this;
    var subMenuView = this.view[SAMPLE_SUB_MENU].clone(this.getPrefix(hamburgerItem.id));
    hamburgerItem.subMenu.children.forEach(function (subMenuItem, index) {
      if (!subMenuItem.isVisible || subMenuItem.isVisible.call(HamburgerMenuItem)) {
        var subMenuItemView = self.getSubMenuItemView(subMenuItem, self.getPrefix(hamburgerItem.id) + index);
        subMenuItemView.isVisible = true;
        if(index!==0)
       subMenuItemView.top = "8px";
        subMenuView.add(subMenuItemView);
      }

    })
    // Hide Sample Widget
   subMenuView.widgets()[0].isVisible = false;
    subMenuView.isVisible = true;
    return subMenuView;
  },
  getPrefix: function (id) {
    return id.replace(/ /g, '')
  },
getSubMenuItemView: function (subMenuItem, id) {

    var subMenuItemView = this.view[SAMPLE_SUB_MENU_ITEM].clone(id);

    var label = subMenuItemView.widgets()[0];

    var counts = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController.getCustomInfo("unreadCount");   

    if (counts) {

        if (subMenuItem.id === "Inbox" && counts > 0) {
            label.text = "Inbox (" + counts + ")";
        }
       
        else {
            label.text = subMenuItem.text;
        }

    } else {
        label.text = subMenuItem.text;
    }

    subMenuItemView.onClick = this.bindAction(subMenuItem.onClick);

    return subMenuItemView;
},
  bindAction: function (originalOnclick) {
    return function () {
      originalOnclick();
    }
  },
  toggle: function (widget, imgArrow ,parentWidget) {
    var menuText = widget.id.split("flx")[0];
    if (imgArrow.src !== "downarrow.png" && imgArrow.src !== "whitedownarrowbri.png") {
      this.collapseAll();
     // imgArrow.src = "downarrow.png";
    } else {
      this.collapseAll(this.activeMenu);
      this.activeMenu = menuText;
      imgArrow.src =  parentWidget.skin === "sknFlxBg1078CABorderRadius8px" ? "uparrowSelectedMenu.png" : "uparrow.png";
      this.view.forceLayout();
      this.expand(widget);
    }
    this.view.forceLayout();
  },
  expand: function (widget) {
    widget.isVisible=true;
    var scope = this;
    var animationDefinition = {
      100: {
        "height": (widget.widgets().length - 1) * 44
      }
    };
    var animationConfiguration = {
      duration: 0.5,
      fillMode: kony.anim.FILL_MODE_FORWARDS
    };
    var callbacks = {
      animationEnd: function () {
        widget.widgets()[0].setFocus(true);
        scope.view.forceLayout();
      }
    };
    var animationDef = kony.ui.createAnimation(animationDefinition);
    widget.animate(animationDef, animationConfiguration, callbacks);
  },

  /**
   * Collapse All the sub menu items
   */
  collapseAll: function (menuText) {
    var self = this;
    var menuItems = this.view[MENU_CONTAINER].widgets();
    menuItems.forEach(function (menuItem, i) {
      if (i % 2 !== 0) {
        self.collapseWithoutAnimation(menuItem);
        var imageWidget = menuItems[i - 1].widgets()[2].widgets()[0];
        if (imageWidget.src === "uparrow.png")  {
          imageWidget.src = "downarrow.png";
        }
        else if (imageWidget.src === "uparrowSelectedMenu.png")
        {
            imageWidget.src = "whitedownarrowbri.png";
        }

      }

    })
    self.view.forceLayout();
  },
   collapseWithoutAnimation: function (widget) {
    widget.height = 0;
    widget.isVisible = false;
    this.view.forceLayout();
  },
  menuToBeHighlight: function(highlightMenu){
     highlightedMenu = highlightMenu;
  },
  highlightHamburgerMenu: function(){
    this.activateMenu(highlightedMenu.parentId,highlightedMenu.childId);
  },
  activateMenu: function (parentId, childId) {
    var parentIndex = 0;
    var menuObject = null;
    var visibleIndex = 1;  //One as offset for sample widget 
    HamburgerMenuItem.config.forEach(function (menuItem) {
      if (!menuItem.isVisible || menuItem.isVisible()) {
        if (menuItem.id.toLowerCase() === parentId.toLowerCase()) {
          parentIndex = visibleIndex;
          menuObject = menuItem;
        }
        visibleIndex++;
      }
    });
    if (menuObject) {
      this.activeMenu = menuObject.id;
      var childIndex = -1;
      var visibleChildIndex = 1;  //One as offset for sample widget 
      var children = this.view[MENU_CONTAINER].widgets();
      this.collapseAll();
      this.resetSkins();
      //While landing on the page, want to see the selected main menu in collapse mode then,
      //comment these below two lines only.
      this.expandWithoutAnimation(children[parentIndex * 2 + 1]);
      children[parentIndex * 2].widgets()[2].widgets()[0].src = "uparrowSelectedMenu.png";
      children[parentIndex * 2].skin = "sknFlxBg1078CABorderRadius8px";
      children[parentIndex * 2].widgets()[0].src = menuObject.highlightIcon;
      children[parentIndex * 2].widgets()[1].skin = activeMainMenuSkin;
      if (menuObject.subMenu.children.length === 0) {
        //    children[parentIndex * 2].skin = "sknFlxBg1078CABorderRadius8px";
        //  children[parentIndex * 2].widgets()[2].widgets()[0].src = "11dp";
      }
      if (childId) {
        var childObject = null;
        menuObject.subMenu.children.forEach(function (childItem) {
          if (!childItem.isVisible || childItem.isVisible()) {
            if (childItem.id.toLowerCase() === childId.toLowerCase()) {
              childIndex = visibleChildIndex;
              childObject = childItem;
            }
            visibleChildIndex++;
          }
        });
        if (childObject) {
          children[parentIndex * 2 + 1].widgets()[childIndex].skin = "slFbox";
          children[parentIndex * 2 + 1].widgets()[childIndex].hoverSkin = "slFbox";
          children[parentIndex * 2 + 1].widgets()[childIndex].widgets()[0].skin = activeSubMenuLabelSkin;
        }
      }
    }

  },

  expandWithoutAnimation: function (widget) {
    widget.height = (widget.widgets().length - 1) * 44;
     widget.isVisible = true;
    this.view.forceLayout();
  },

 /* resetSkins: function () {
    var subMenus = this.view[MENU_CONTAINER].widgets().filter(function (child, i) {
      return i % 2 !== 0;
    })
    subMenus.forEach(function (subMenu) {
      subMenu.widgets().forEach(function (subMenuItem) {
        subMenuItem.widgets()[0].skin = inactiveSubmenuLabelSkin;
      })
    })

  },*/
  resetSkins: function () {
    var menuItems = this.view[MENU_CONTAINER].widgets();

    // 🔁 Reset parent menu icons & skins
    menuItems.forEach(function (menuItem, index) {
        if (index % 2 === 0) { // Parent menu
            var menuId = menuItem.id.replace("flx", "");

            HamburgerMenuItem.config.forEach(function (configItem) {
                if (menuId === configItem.id.replace(/ /g, "")) {
                    menuItem.widgets()[0].src = configItem.icon; // 🔹 reset icon
                    menuItem.skin = "slFbox";
                    menuItem.widgets()[1].skin = inactiveSubmenuLabelSkin;
                }
            });
        }
    });

    // 🔁 Reset submenu text skins
    var subMenus = this.view[MENU_CONTAINER].widgets().filter(function (child, i) {
        return i % 2 !== 0;
    });

    subMenus.forEach(function (subMenu) {
        subMenu.widgets().forEach(function (subMenuItem) {
            subMenuItem.widgets()[0].skin = inactiveSubmenuLabelSkin;
        });
    });

    this.view.forceLayout();
},
  getParentMenuItemView: function (hamburgerItem) {
    var parentMenuFlex = this.view[SAMPLE_MENU].clone(this.getPrefix(hamburgerItem.id));
    var childWidgets = parentMenuFlex.widgets();
      childWidgets[0].src = hamburgerItem.icon;
      childWidgets[1].text = (hamburgerItem.text);
    parentMenuFlex.isVisible = true;
    return parentMenuFlex;
  },
   getSubMenuView: function (hamburgerItem) {
    var self = this;
    var subMenuView = this.view[SAMPLE_SUB_MENU].clone(this.getPrefix(hamburgerItem.id));
    hamburgerItem.subMenu.children.forEach(function (subMenuItem, index) {
      if (!subMenuItem.isVisible || subMenuItem.isVisible.call(HamburgerMenuItem)) {
        var subMenuItemView = self.getSubMenuItemView(subMenuItem, self.getPrefix(hamburgerItem.id) + index);
        subMenuItemView.isVisible = true;
        if(index!==0)
       subMenuItemView.top = "8px";
        subMenuView.add(subMenuItemView);
      }

    })
    // Hide Sample Widget
   subMenuView.widgets()[0].isVisible = false;
    subMenuView.isVisible = true;
    return subMenuView;
  },
  getPrefix: function (id) {
    return id.replace(/ /g, '')
  },
  getSubMenuItemView: function (subMenuItem, id) {
  var subMenuItemView = this.view[SAMPLE_SUB_MENU_ITEM].clone(id);
  var label = subMenuItemView.widgets()[0];
  var text = subMenuItem.text;
  if (text === "Inbox") {
    var AuthPresenter = kony.mvc.MDAApplication.getSharedInstance().getModuleManager().getModule("AuthModule").presentationController;
    var count = AuthPresenter.getCustomInfo("unreadCount");
    if (typeof count !== "undefined" && count !== null) {
      text = "Inbox (" + count + ")";
    } else {
      text = "Inbox";
    }
  }

  label.text = text;
  subMenuItemView.onClick = this.bindAction(subMenuItem.onClick);

  return subMenuItemView;
}

 
	};
});