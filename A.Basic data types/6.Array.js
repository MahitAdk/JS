const arr=[0,2,4,6,8]
console.log(arr[2]);

const arr2=new Array(5,6,7,8);
//Array operations 

//push(item)
//pop()
//unshift(item)Replaces an element in 2nd place and inserts item to 1st place
//shift() removes the first element from an array and returns the removed element
//arr2.includes(item) checks if an item is present in the array or not in form of true or false
//arr2.indexof(item) checks the index of the element in the array
//arr3=arr2.join()Binds the elemetns of an array together and converts them to string
//arr2.slice(start,stop) returns a shallow copy of a portion of an array into a    new array(i.e print element from index start to stop-1)
//In slice start is inclusive and stop is exclusive
//splice (start,stop) adds/removes elements from an array starting from start till stop


//For string

mav_he=['a','b',c]
dc_he=['d','e','f']

//const newarr=mav_he.concact(dc_he)  concatenates dc array value to mav_he and returns new array
//If we use push operation the enter array will be considered as single element and accessed as mv_he[3][0]
//Another way to join both of these arrays is by using spread operator
const newarr=[...mav_he,...dc_he]


const another=[1,2,3,[4,5],6,7,[6,7[8,9]]];
const real=another.flat(infinity)
//isArray:to check if given data is array or not  real  Array.isArray('H')
//Array.from('K')Converts data to array
//Let a=10,b=20,c=30
//Array.of(a,b,c):Converts the set of variable to array