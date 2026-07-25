(() => {
    "use strict";

    const forms = documents.querySelectorAll(".needs-validation");

    Array.form(forms).forEach((form) => {
        form.addEventListener("submit",(event) => {
            if (!form.checkValidation()) {
                event.preventDefault();
                event.stopPropagation();
            }
        
            form.classList.add("was-validated");
    }, false )
    
});

})();