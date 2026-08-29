define(function() {

return {
constructor: function(baseConfig, layoutConfig, pspConfig) {
    this._lblDate="";
    this._clnPlaceholder="";
    this._lblError="";
    this.context = {};
    this.parentScope="";

},
//Logic for getters/setters of custom properties
initGettersSetters: function() {
defineSetter(this, "lblDate", function(val) {
if((typeof val==='string') && (val !== "")){
    this._lblDate=val;
}
});
defineGetter(this, "lblDate", function() {
return this._lblDate;
});
defineSetter(this, "clnPlaceholder", function(val) {
if((typeof val==='string') && (val !== "")){
    this._clnPlaceholder=val;
}
});
defineGetter(this, "clnPlaceholder", function() {
return this._clnPlaceholder;
});
defineSetter(this, "lblError", function(val) {
if((typeof val==='string') && (val !== "")){
    this._lblError=val;
}
});
defineGetter(this, "lblError", function() {
return this._lblError;
});

},
preShow:function(){
    this.view.clnDate.calendarIconAlignment=constants.CALENDAR_ICON_ALIGN_LEFT;
    this.view.imgCalendarIcon.onTouchStart=this.openCalendar;
    this.view.clnDate.dateEditable=false;
    var mydate = new Date();
    var currDate =[mydate.getDate(), mydate.getMonth() + 1, mydate.getFullYear()];
    this.view.clnDate.validEndDate  = currDate;
    //this.view.clnDate.view=constants.CALENDAR_VIEW_TYPE_DEFAULT
    //this.view.clnDate.gridTheme=kony.calendar.MODERN;
    var context1 = {
        "widget": this.view.clnDate,
        "anchor": "top",
        };
    this.view.clnDate.setContext(context1);
    var myGridConfig = {
        gridConfig: {
            headerSkin: "sknCalGrid",
            gridCellSelectedSkin:"sknCalCellSelected",
            gridCellSkin:"sknCalCell",
            gridCellTodaySkin:"sknCalCell",
            gridCellInactiveDaysSkin:"sknCalInactiveCell",
            gridCellWeekendSkin:"sknCalWeekend",
            leftNavigationImage:"vector.png",
            rightNavigationImage:"vector1.png"
        }
    };
    this.view.clnDate.viewConfig=myGridConfig;
    this.setData(this.context);
    },
    setData:function(param){
        var scope= this;
        scope._lblDate=param.labelName;
        scope._clnPlaceholder=param.clnPlaceholder;
        this.setUI();
    },
    setUI:function(){
        var scope = this;
      if(scope._lblDate){
        scope.view.lblDate.text = scope._lblDate;
      }else{
        scope.view.lblDate.text = "";
      }
      if(scope._clnPlaceholder){
        scope.view.clnDate.placeholder = scope._clnPlaceholder;
      }else{
        scope.view.clnDate.placeholder= "";
      }
    },
     setContext: function(context, scope) {
      this.context=context;
      if(this.parentScope ===""){
        this.parentScope = scope;
      }
      //this.setData();
    },
    openCalendar:function(){
        this.view.clnDate.open();
    },
    sendDate:function(){
        var params;
        params={
            "dateComponents":this.view.clnDate.dateComponents,
            "formattedDate":this.view.clnDate.formattedDate,
            "isStartDate":this.view.lblDate.text==="Start Date"?true:false
        }
        this.parentScope.getDate(params);
    },
    resetDate:function(){
       this.view.clnDate.clear();
       this.view.lblError.text="";
       this.view.lblError.isVisible=false;

    },
    showFieldError:function(error){
        if(error!==""){
            this.view.lblError.isVisible=true;
            this.view.lblError.text=error;
        }
        else{
            this.view.lblError.isVisible=false;
            this.view.lblError.text=""; 
        }
    }

};
});