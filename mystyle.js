let set1 = [3, 1, 7, 9,];
let set2 = [2, 4, 1, 9, 3];
let result = [...set1, ...set2];
console.log(result);
// the distinct ones are 
let distinct = [];

for(let i = 0 ; i < set1.length; i++){
    if(!set2.includes(set1[i])){
        distinct.push(set1[i])
    }
    if(!set1.includes(set2[i])){
        distinct.push(set2[i])
    }
}
console.log(distinct)

//Then the addition of one and two;
//Using LOOP;
let sum = 0;
for(i = 0; i < set1.length; i++){
    if(!set2.includes(set1[i])){
    sum = sum + set1[i];
    }
}
for(i = 0; i < set2.length; i++){ 
    if(!set1.includes(set2[i])){
        sum = sum + set2[i];
    }
}
console.log(sum);

// function dot_product(ps){
//     let v1 = [1, 2, 3];
//     let v2 = [4, 5, 6,];
//     ps.value = 0
//     for(i = 0; i < v1.length; i++){
//     ps.value = ps.value + v1[i] * v2[i]
//     }
// } 
// let ps = {value: 0};
// dot_product(ps);
// console.log(ps.value)
function dot_product(){
    v1 = [1, 2, 3];
    v2 = [4, 5, 6];
    ps = 0;
    for(i = 0; i < v1.length; i++){
        ps = ps + v1[i] * v2[i]
    }
    return ps;
}
let answer = dot_product();
console.log(dot_product())