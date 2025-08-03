/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse"  };
//write your code here
var firstName = student.name;
var rollNumber = student.roll ;
var deptName = student.department;

var overallEmail = firstName.concat(rollNumber+"."+deptName+"@ph.ac.bd");
console.log(overallEmail);

