

// Assignment #1 - Create a function isLegal that returns true or false if a user is above 18. It takes a user as an input.
// interface User{
//     name:string,
//     age:number,
//     adhar:number,
//     email?:number
// }

// function isLegal(user:User):boolean{
//     if(user.age>18) return true;
//     else return false;
// }

// const val=isLegal({
//     name:"akshita",
//     age:34,
//     adhar:234567
// })


//types
// type addhar=number|string;

// function print(adh:addhar){
//     console.log(adh);
// }
// print('hello')

//Given an array of positive integers as input, return the maximum value in the array

function maxValue(arr: number[]) {
    let max = 0;
    for (const val of arr) {
        if (val > max) {
            max = val;
        }
    }
    return max;
}

console.log(maxValue([1, 2, 3]));

