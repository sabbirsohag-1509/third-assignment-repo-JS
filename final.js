/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var dividedArea = area / 2;
console.log(dividedArea); 



/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money >= 25000){
    console.log("Laptop");
}
else if(money >= 10000){
    console.log("Cycle");
}
else{
    console.log("Chocolate");
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for( i = 1; i <= lastDay; i++){
    if(i % 3 === 0){
        console.log(i +" - medicine");
    }
    else{
        console.log(i +" - rest");
    }
}



/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if(fileName === 'result.pdf' || fileName === 'data.docx' || fileName === '#exp.mp4' ){
    console.log("Store");
}
else{
    console.log("Delete");
}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse"  };
//write your code here
var firstName = student.name;
var rollNumber = student.roll ;
var deptName = student.department;

var overallEmail = firstName.concat(rollNumber+"."+deptName+"@ph.ac.bd");
console.log(overallEmail);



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