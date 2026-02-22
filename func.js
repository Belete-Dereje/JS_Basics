function sum(...numbers){
    let total=0;
    for(const num of numbers){
        total+=num;

    }
    return total;
}
console.log(sum(1,5,7,9,9,20));

//Object As Parameter
function login(user){
    return `User ${user.name} with id of ${user.id} is Logged in Successfully`;
}

const obj1 = {
    id: 19,
    name:'Belete'
    
};
console.log(login(obj1));
console.log(login({
    name:'BOAZ',
    id :21
}))

//Array As Parameters
function array(...arr){
    const index=Math.floor(Math.random()*arr.length);
    const item=arr[index];
    console.log(item);
}

array(21,98,0,8)
console.log(window.innerHeight);

//Arrow Functions

const add=(a,b)=>a+b;
console.log(add(10,34));


const numbers=[1,2,3,4,5,];
numbers.forEach(function(n){
    console.log(n);
})
numbers.forEach(n=>console.log(n));


//Immediatelly Invoked Functions
(function () {
    const user='Belete';
    console.log(user);
    const hello=()=>console.log('Hello from IIFE');
    hello();

})();

(function (name){
    console.log('Hello '+name);

})('BOAZ');