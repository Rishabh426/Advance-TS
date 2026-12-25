type Input = string | number;

function firstElement(arr: Input[]) {
    return arr[0];
}

const arr: Input[] = ["Rishabh", "Sharma"];
const value = firstElement(arr);

/* Issues here :

console.log(value.toUpperCase()) gives an error though it should not give it as the value is string 
But it stills throws an error because the type of value is an Input which can have both number and string

Another issue is developers can give mixed values as well say 
arr = [1, 2, 3, "Rishabh", "Sharma"]
we wanted to ensure that developer give only one type of element either string or number, there is an easy 
fix for this as well

function firstElement(arr: number[] | string[]) {
    console.log(arr[0]);
}
so issue 2 can be addressed by this method as well it will work totally
another way to solve this problem is using GENERICS
*/

function getElement1<T>(nums: T[]) {
    return nums[0];
}
function getElement2<T>(nums: T[]) {
    return nums[1];
}

let num1 = getElement1<string>(["Rishabh", "Sharma"]);
let num2 = getElement2<number>([1, 2, 3]);

console.log(num1?.toUpperCase());
console.log(num1?.toLowerCase());
console.log(num2);



