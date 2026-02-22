let age=12;
if(age>=18){
    console.log('You can vote');
}else{
    console.log("You can't  vote");
}

//Using ternary operator
age >= 18 ? console.log("You can vote"):console.log("You can't vote");

// Assign value based on condition
let canVote = age >= 18 ? true:false;
let canVote2=age >=18 ? 'You Can Vote':"You Can't Vote";
console.log(canVote);
console.log(canVote2);