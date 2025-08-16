// //normal function
// function taha() {

//     console.log('Taha is Web Developer');
// }

// //function calling
// taha();


// let ghani = function () {

//     console.log('ghani is Web Developer');
// }

// ghani();


// // Anonymous Function

// let sadeem = () => {
//     console.log('Sadeem is Web Developer');
// }


//Parameters and Arguments
//parentheses
// function sample(name,age){

//     console.log(name,age);

// }


// //Arguments
// sample('Taha',17);

$(document).ready(function () {

    // $('.b1').css('backgroundColor','black'); //for single style

    // $('.b1').css({'backgroundColor':'black', 'color':'yellow'}); // for multiple style

    //mouse methods
    //click
    //dblclick
    //contextmenu
    //mouseenter
    //mouseleave

    $('.b1').click(function () {

        $(this).css({ 'backgroundColor': 'cyan', 'color': 'blue' });

    });

    $('.b2').dblclick(function () {

        $(this).css({ 'backgroundColor': 'green', 'color': 'lightgreen' });
    });

    $('.b3').contextmenu(function () {

        $(this).css({ 'backgroundColor': 'black', 'color': 'white' });
    });

    $('.topParent').mouseenter(function () {

        $(this).css({ 'backgroundColor': 'purple', 'cursor': 'pointer' });

    });

    $('.topParent').mouseleave(function () {

        $(this).css('backgroundColor', 'blue');

    });

    //keyboard methods
    //keydown
    //keypress
    //keyup

    $(document).keypress(function (color) {


        // if (event.key === 'a') {

        //     $('.main').css('backgroundColor', 'blue');

        // } else if (event.key === 'Enter') {

        //     $('.main').css('backgroundColor', 'green');

        // }else if(event.which === 32){

        //     event.preventDefault();   
        //     $('.main').css('backgroundColor', 'teal');
        // }

        if (color.key === 'r') {
            $('.main').css('backgroundColor', 'red');
        } else if (color.key === 'g') {
            $('.main').css('backgroundColor', 'darkgreen');
        } else if (color.key === 'c') {
            $('.main').css('backgroundColor', 'cyan');
        } else if (color.key === 'y') {
            $('.main').css('backgroundColor', 'yellow');
        } else if (color.key === 'p') {
            $('.main').css('backgroundColor', 'hotpink');
        }else if(color.which === 32){
            color.preventDefault();
             $('.main').css('backgroundColor', 'blue');
        }

    });

    $(document).keyup(function (e) {

        if (e.which === 32) {
            $('.main').css('backgroundColor', 'black');
        }

    });

});
