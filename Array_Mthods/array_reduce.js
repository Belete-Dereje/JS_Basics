const numbers=[1,2,3,4,5,6,7,8,9,10];
// const sum=numbers.reduce(function(acc,cur){
//     return acc+=cur;
// }, 0 )
// console.log(sum);



//
const sum2 = numbers.reduce((acc,cur)=>acc+=cur,10);
console.log(sum2);


//Real world Examples
const cart=[
    {id:1,name:'Product 1',price:130},
    {id:2,name:'Product 2',price:150},
    {id:3,name:'Product 3',price:175}
]
const priceSum=cart.reduce((acc,cur)=>acc+=cur.price,0);
console.log(priceSum);