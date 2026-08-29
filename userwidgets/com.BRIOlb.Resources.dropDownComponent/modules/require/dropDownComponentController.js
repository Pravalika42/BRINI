define(function() {

	return {
		constructor: function(baseConfig, layoutConfig, pspConfig) {
            this.context = {};
            this.parentScope="";
		},
		//Logic for getters/setters of custom properties
		initGettersSetters: function() {
            
		},
        /**
        * @function
        *
        */
        onTouchStart : function(){
            if(this.view.flxSegDropDown.isVisible == false){
               this.view.flxSegDropDown.isVisible = true;
            }else{
                this.view.flxSegDropDown.isVisible = false;
            }
        },

        segOnRowClick: function(){
            var rowData=this.view.segDropDownValue.selectedRowItems;
            this.view.flxSegDropDown.isVisible = false;
            this.view.lblDropDown.text = rowData[0].lblDropDownValue["text"];
            this.view.lblDropDown.skin = "sknLbl29292916px";
            this.parentScope.filterBy=this.view.lblDropDown.text;
            this.parentScope.enableLogin();
            kony.print("rowData"+rowData);
        },
        setDropdownData:function(dropDownValue,scope){
            if(this.parentScope ===""){
                this.parentScope=scope;
            }
            this.view.lblDropDown.text="Choose Value";
            var finalData=[];
             this.view.segDropDownValue.widgetDataMap={
                "lblDropDownValue":"lblDropDownValue"     
            }
            var finalData = dropDownValue.map(myFunc)
            function myFunc(data){
                return{
                "lblDropDownValue":{
                        "text":data
                    }
                }
            }
           
           this.view.segDropDownValue.setData(finalData); 
        }
	};
});