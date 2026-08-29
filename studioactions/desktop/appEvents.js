define({
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_AppEvents_eeaf5a02c4fe438692fe386e473cd04c: function AS_AppEvents_eeaf5a02c4fe438692fe386e473cd04c(eventobject) {
        var self = this;
        var self = this;
        var qpExists = window.location.href.indexOf("qp=");
        if (qpExists !== -1) {
            return "frmDashboard";
        } else {
            return "frmLogin";
        }
    }
});