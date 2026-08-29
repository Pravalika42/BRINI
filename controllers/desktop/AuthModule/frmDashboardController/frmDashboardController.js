define({ 

 formPreShow: function() {
     this.setHeader();
 },
 setHeader : function(){
    this.view.hamburger.menuToBeHighlight({
                "parentId": "Dashboard",
                "childId": ""
            });
             this.view.headerComponent.imgHamburgerIcon.onTouchEnd = this.setHamburger;
             this.view.headerComponent.flxDownPopup.isVisible = false;
 },
 setHamburger: function(){
    this.view.flxLeft.isVisible = this.view.flxLeft.isVisible ? false : true;
 }

 });