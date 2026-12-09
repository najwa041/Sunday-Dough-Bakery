$(document).ready(function() {

    // Submit Recipe Form Validation
    $("#recipeForm").on("submit", function(event) {

        event.preventDefault();

        // Get values from the form
        let name = $("#yourname").val().trim();
        let recipe = $("#recipename").val().trim();
        let category = $("#category").val();
        let ingredients = $("#ingredients").val().trim();
        let instruction = $("#instruction").val().trim();

        // Check whether all fields are filled
        if (
            name === "" ||
            recipe === "" ||
            category === "" ||
            ingredients === "" ||
            instruction === ""
        ) {
            $("#formMessage")
                .text("Please complete all fields!")
                .css("color", "red");

        } else {

            $("#formMessage")
                .text("Your recipe has been submitted successfully!")
                .css("color", "lightgreen");

            // Clear the form
            $("#recipeForm")[0].reset();
        }

        // Change Event
        $("#category").on("change", function() {

        let selectedCategory = $(this).val();

        $("#categoryMessage")
            .text("You selected: " + selectedCategory)
            .css("color", "#C9A66B");

        });

        // Focus Event
        $("#yourname, #recipename, #ingredients, #instruction").on("focus", function() {

        $(this).css("border", "2px solid #C9A66B");

        });

    });

});
