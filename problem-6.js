/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var percentageIncreaseInYear = 5;

for(i = 1; i <= experience; i++){
     startingSalary = startingSalary + (startingSalary * percentageIncreaseInYear / 100);
     
     var presentSalary = (startingSalary.toFixed(2));
}
console.log(presentSalary);