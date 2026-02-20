//1.
function calculate(a, b, operationCallback) {
  let result = a + b;
  console.log(`The sum is ${result}.`);
  operationCallback(result); 
}

function displayResult(finalValue) {
  console.log(`The final value is: ${finalValue}`);
}
calculate(5, 3, displayResult); 
//2.
function getUser(){
    return new Promise((resolve,reject) =>{
        let user = true;
        if(!user){
            reject(new Error("User not found"));
        }
        else{
            resolve("John");
        }
    });
}
getUser();
    .then((name) => {
        console.log(name);
    })
    .catch((err)=>{
        console.log(err.message)
    })
