const numbers=[1,2,3,4,5,6,7,8,9,10];
// const doubleNumbers=numbers.map((number)=>number*2);
// console.log(doubleNumbers);

// //Using for each method for the same functions
// const doubledNumbers=[];
// numbers.forEach(function(number){
//     return doubledNumbers.push(number*3);
// })
// console.log(doubledNumbers);


const companies=[
    {name:'Company One',Category:'Finance',start:1981,end:2004},
    {name:'Company Two',Category:'Retail', start:1992, end: 2008},
    {name:'Company Three', Category:'Auto', start:1999,end:2007},
    {name:'Company Four', Category:'Retail',start:1989,end:2010},
    {name:'Compny Five', Category:'Technology',start:2009,end:2014},
    {name:'Company Six',Category:'Finance',start:1987,end:2010},
    {name:'Company Seven',Category:'Auto',start:1986,end:1996},
    {name:'Company Eight',Category:'Technology',start:2011,end:2016},
    {name:'Company Nine',Category:'Retail',start:1981,end:1989}
]
//Create company name Array
// const companyNames=companies.map(function(company){
//     return company.name;
// })
// console.log(companyNames);


//create a company array with name and Category
// const companyInfo=companies.map((company)=>{
//     return{
//         name:company.name,
//         category:company.Category
//     }
// })
// console.log(companyInfo);


//Create an Array of Company with the object name and length in Years
// const year=companies.map((company)=>{
//     return{
//         name:company.name,
//         year:company.end-company.start
//     }
// })
// console.log(year);



//Chain map Methods
// const sqrtAndDouble=numbers.map((number=>Math.sqrt(number))).map((num)=>num*2);
// console.log(sqrtAndDouble);

//Chain map Method Using The old version
// const sqrtAndDouble2=numbers
// .map(function(number){
//     return Math.sqrt(number);
// })
// .map(function(sqrt){
//     return sqrt*2;
// })
// console.log(sqrtAndDouble2);

//Chaining Different Methods
const evenDouble=numbers
.filter((number)=>number % 2===0)
.map((num)=>num *2);


console.log(evenDouble);