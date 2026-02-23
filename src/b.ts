//enums-define named constants
// enum Direction{
//     up,
//     down,
//     left,
//     right
// }

// function keyPressed(key:Direction){
//     //do someting
//     if(key == Direction.down){

//     }
// }

//generics-help us create components that work with any data type and still is compile time safe and can infer the type of value correctly
// function doSomethig<T>(input:T){
//     console.log(input);
// }
// doSomethig<string>("hello");

// Let’s say you have a function that needs to return the first element of an array. Array can be of type either string or integer

function firstelement<T>(arr:T[]){
    return arr[0];
}
const val=firstelement<string>(["hello","rekha"]);
if (val !== undefined) {
    console.log(val.toUpperCase());
} else {
    // handle empty array / undefined result
    console.log("No value");
}



