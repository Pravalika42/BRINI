define(function() {

  return {

    /* 
     * Initializes the pagination component.
     * Sets up the view, callback, default values, and binds UI events.
     */
    init: function(view, callback, pageSize) {
      this.view = view;
      this.onPageSelect = callback; // callback to parent (e.g. controller)
      this.pageSize = pageSize || 10;
      this.currentPage = 1;
      this.totalPages = 0;
      this.updatedData = [];
      this.bindEvents();
    },

    /* 
     * Accepts dataset for pagination.
     * Calculates total pages, resets to first page, and triggers initial UI update.
     */
    setData: function(data) {
      this.updatedData = data || [];
      this.totalPages = Math.ceil(this.updatedData.length / this.pageSize);
      this.currentPage = 1;
      this.updatePagination();
      this.triggerPageChange();
    },

    /* 
     * Binds click/touch handlers to page labels and navigation icons.
     * Ensures user interactions are captured for pagination updates.
     */
    bindEvents: function() {
      for (let i = 1; i <= 7; i++) {
        this.view["lblPage" + i].onTouchEnd = (event) => {
          if (event.text && event.text !== "...") {
            this.currentPage = parseInt(event.text);
            this.triggerPageChange();
            this.updatePagination();
          }
        };
      }

      this.view.imgPreviousPage.onTouchEnd = () => this.navigate("Previous");
      this.view.imgFirstPage.onTouchEnd = () => this.navigate("First");
      this.view.imgNextPage.onTouchEnd = () => this.navigate("Next");
      this.view.imgLastPage.onTouchEnd = () => this.navigate("Last");
    },

    /* 
     * Handles navigation button clicks.
     * Moves current page based on the selected direction and refreshes UI.
     */
    navigate: function(direction) {
      switch (direction) {
        case "First": this.currentPage = 1; break;
        case "Previous": this.currentPage = Math.max(1, this.currentPage - 1); break;
        case "Next": this.currentPage = Math.min(this.totalPages, this.currentPage + 1); break;
        case "Last": this.currentPage = this.totalPages; break;
      }
      this.triggerPageChange();
      this.updatePagination();
    },

    /* 
     * Calculates the data slice for the active page and triggers parent callback.
     * Parent (controller) uses this to refresh segment/list data.
     */
    triggerPageChange: function() {
      const start = (this.currentPage - 1) * this.pageSize;
      const paginatedData = this.updatedData.slice(start, start + this.pageSize);
      if (typeof this.onPageSelect === "function") {
        this.onPageSelect(paginatedData, this.currentPage, this.totalPages);
      }
    },

    /* 
     * Builds pagination number array dynamically.
     * Handles '...' logic for skipped pages and updates pagination UI.
     */
    updatePagination: function() {
        let paginationArray = [];

        if (this.totalPages <= 5) {
            // Simple case: all pages fit
            for (let i = 1; i <= this.totalPages; i++) paginationArray.push("" + i);
            this.handleNextPreviousBtnVisibility(false);
        } else {
            const diffOfCurrentFirst = this.currentPage - 1;
            const diffOfLastCurrent = this.totalPages - this.currentPage;

            // Pages before current
            if (diffOfCurrentFirst <= 3) {
            for (let i = 1; i < this.currentPage; i++) paginationArray.push("" + i);
            } else {
            paginationArray.push("1", "...");
            paginationArray.push("" + (this.currentPage - 1));
            }

            // Current page
            paginationArray.push("" + this.currentPage);

            // Pages after current
            if (diffOfLastCurrent <= 3) {
            for (let i = this.currentPage + 1; i <= this.totalPages; i++)
                paginationArray.push("" + i);
            } else {
            paginationArray.push("" + (this.currentPage + 1));
            if (this.currentPage === 1) paginationArray.push("" + (this.currentPage + 2));
            paginationArray.push("...", "" + this.totalPages);
            }

            this.handleNextPreviousBtnVisibility(true);
        }

        // Make sure order is left-to-right (ascending)
        paginationArray = paginationArray.filter(Boolean);

        this.setPaginationButtonUI(paginationArray.reverse());
        this.updateIconsOfNextPreviousBtn();
    },

    /* 
     * Controls visibility of navigation icons.
     * Shown only when total pages exceed visible limit.
     */
    handleNextPreviousBtnVisibility: function(visibility) {
      this.view.imgPreviousPage.isVisible = visibility;
      this.view.imgFirstPage.isVisible = visibility;
      this.view.imgNextPage.isVisible = visibility;
      this.view.imgLastPage.isVisible = visibility;
    },

    /* 
     * Updates pagination label texts and highlights current page.
     * Applies different skins for active and inactive pages.
     */
    setPaginationButtonUI: function(paginationArray) {
      for (let i = 1; i <= 7; i++) {
        if (i <= paginationArray.length) {
          this.view["lblPage" + i].text = paginationArray[i - 1];
          this.view["lblPage" + i].isVisible = true;
          this.view["lblPage" + i].skin =
            parseInt(paginationArray[i - 1]) === this.currentPage
              ? "sknHighlightSelectedPage"
              : "sknLbl29292916px";
        } else {
          this.view["lblPage" + i].isVisible = false;
        }
      }
    },

    /* 
     * Updates the navigation arrow icons and enables/disables them
     * based on current page (e.g., disables previous when on page 1).
     */
    updateIconsOfNextPreviousBtn: function() {
      this.view.imgFirstPage.src = this.currentPage === 1
        ? "paginationdisabledleftend.png"
        : "paginationenabledleftend.png";
      this.view.imgPreviousPage.src = this.currentPage === 1
        ? "paginationdisabledleft.png"
        : "paginationenabledleft.png";
      this.view.imgNextPage.src = this.currentPage === this.totalPages
        ? "paginationdisabledright.png"
        : "paginationenablerightdefault.png";
      this.view.imgLastPage.src = this.currentPage === this.totalPages
        ? "paginationdisabledrightend.png"
        : "paginationenabledrightenddefault.png";

      this.view.imgFirstPage.setEnabled(this.currentPage > 1);
      this.view.imgPreviousPage.setEnabled(this.currentPage > 1);
      this.view.imgNextPage.setEnabled(this.currentPage < this.totalPages);
      this.view.imgLastPage.setEnabled(this.currentPage < this.totalPages);
    }
  };
});
