var storedJsonString = localStorage.getItem('info');  
var StudentInfo = JSON.parse(storedJsonString);  
if (storedJsonString !== null){

let middleInitial = StudentInfo.mName.charAt(0) + ".";

let Course = StudentInfo.Course;
let StudentID = StudentInfo.SID; 
let ParentName = StudentInfo.FatherName ;  
let Fullname =  StudentInfo.fName + " " + middleInitial + " " + StudentInfo.lName;
let ParentNumber = StudentInfo.FatherNumber ;
let ParentAddress = StudentInfo.Hnumber + " " + StudentInfo.street + " " + StudentInfo.Brgy + " " + StudentInfo.City + ".";


document.getElementById("PName").innerHTML = ParentName ;
document.getElementById("PAddress").innerHTML = ParentAddress;
document.getElementById("PNumber").innerHTML = ParentNumber;
document.getElementById("myID").innerHTML = StudentID;
document.getElementById("myName").innerHTML = Fullname;
document.getElementById("myCourse").innerHTML = Course; 

  

} else{
alert("Fillup The Form");
}