//Filter methods
const number=[1,2,3,4,5,6,7,8,9,10,11,12,13,14];
// const num=number.filter(function(numbers){
//     return numbers %2===0;
// })
// const odd=number.filter(num=>num%2!==0);
// console.log(odd);
// console.log(num);

//filter using forEach
// const even=[];
// const Odd=[];
// number.forEach(function(numbers){
//     if (numbers % 2 === 0){
//         even.push(numbers);
//     }else{
//         Odd.push(numbers);
//     }

// })
// console.log(even);
// console.log(Odd);



//Companies Challenge
const companies=[
    {name:'Company One',Category:'Finance',start:1981,end:2004},
    {name:'Company Two',Category:'Retail', start:1999, end: 2008},
    {name:'Company Three', Category:'Auto', start:1999,end:2007},
    {name:'Company Four', Category:'Retail',start:1989,end:2010},
    {name:'Compny Five', Category:'Technology',start:2009,end:2014},
    {name:'Company Six',Category:'Finance',start:1987,end:2010},
    {name:'Company Seven',Category:'Auto',start:1986,end:1996},
    {name:'Company Eight',Category:'Technology',start:2011,end:2016},
    {name:'Company Nine',Category:'Retail',start:1981,end:1989}
]

//Get Only Retail Companies
const retailCompany=companies.filter((compani)=>compani.Category==='Retail')
console.log(retailCompany);

//Get Companies started in and after 1980 and ended before 2005
const started=companies.filter(function(compani){
    return compani.start >=1980 && compani.end<=2005;
})
console.log(started);

