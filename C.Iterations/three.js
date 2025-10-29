//for of

const arr=[1,2,3,4,5]
for (const nu of arr) {
    //console.log(nu);
}

const arr2=['a','b','c','d']
for (const num of arr2) {
    //console.log(num);
}

//Maps
//Remembers order as compared to object which doesn't
//Doesn't contain any duplicate

const map = new Map();
map.set('AR','Argentina')
map.set('US','United States')
//console.log(map);

//Display in normal format to avoid array like appearance
for (const [key,ele] of map) {
    console.log(key, '=', ele)
    
}

//For of loop can't be used for object, instead we use for-in loop which can be used for array as well
//For in can't be used to iterate maps