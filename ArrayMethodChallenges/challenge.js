const people=[
    {fName:'Belete',lName:'Dereje',email:'Bela@gmail.com',phone:'9 037 718 06',age:23},
    {fName:'Daniel',lName:'Yirdaw',email:'dani@gmail.com',phone:'9 987 945 87',age:42},
    {fName:'Asegdew',lName:'Lemma',email:'Aseglmm@gmail.com',phone:'09 167 898 90',age:15},
    {fName:'Tola',lName:'Gobena',email:'toli@gmail.com',phone:'9 077 710 06',age:25},
    {fName:'Kebew',lName:'Demelash',email:'kebewa@gmail.com',phone:'9 987 718 12',age:52},
    {fName:'Nati',lName:'Netsanet',email:'natua@gmail.com',phone:'9 089 987 436 2',age:21},
]


//get all people in and under 25 and show only their names and email
// const youngPeoples=people
// .filter((peoples)=>peoples.age<=25)
// .map((fltr)=>{
//     return{
//         name:fltr.fName + ' ' + fltr.lName,
//         email:fltr.email
//     }
// })
// console.log(youngPeoples);



//add all positive number from the array
// const num=[2,-30,50,20,-12,-9,7];
// const positiveSum=num.filter((number)=>number>=0)
// .reduce((acc,cur)=>acc+=cur,0)
// console.log(positiveSum);


//Capitalize the first letter of elements of Array
const words=['developer','programmer','codder','belete'];
//const capitalizeWords=words.map((word)=>word.charAt(0).toUpperCase() + word.slice(1))//another alternative option below this line
const cWords=words.map((word)=>{
    return word[0].toUpperCase() + word.slice(1,word.length);

});
//console.log(capitalizeWords);
console.log(cWords);