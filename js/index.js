$(document).ready(function () {

    $(".hamburger").click(function () { // start of $(hamburger).
        $(".navigation").toggleClass("changee"); // to toggle (change) hamburger between lines and X sign.
    }); //end of $(hamburger).

    lightbox.option({
        'resizeDuration': 150, // indicates how quickly library images should be resized.
        'wrapAround': true // specifies if library images should continue and start from the 1st after reaching the last.
    });

    $(window).scroll(function () { // start of $(window), for library images left and right movement.
        let position = $(this).scrollTop(); // to create variable for position.
        //console.log(position); // to check scroll position.

        if (position >= 300) { // if scroll position from top is greater or equal to 80px.
        $(".gallery").addClass("change"); // then add class "change" (from the css file).
    } else {
        $(".gallery").removeClass("change"); // else remove class.
    }
    
    }); // end of $(window).

    // attaching click events to the entire accordion.
    $(".writersAccordion").click(function (event) { // start of $(writersAccordion).

        // split() uses "-" to split the id (btn-Shakespeare_William) into an array (btn, William_Shakespeare).
        if (event.target.id.split("-")[0] === "btn") { // if user clicks on the target which the id has been split and the 1st element is "btn".
            // console.log(event.target.id.split("-")); // to test if the statement works.
            $("#book1").attr("src", "imgz/writers/" + event.target.id.split("-")[1] + "-book1.jpg"); // to select the 1st image.

            $("#book2").attr("src", "imgz/writers/" + event.target.id.split("-")[1] + "-book2.jpg"); // to select the 2nd image.
        }
    }); // end of $(writersAccordion).

}); // end of $(document).