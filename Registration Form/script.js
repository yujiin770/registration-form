document.getElementById('myform').addEventListener('submit', function(event) {
    event.preventDefault(); 

    var firstName = document.getElementById('fName').value;
    var middleName = document.getElementById('mName').value;
    var lastName = document.getElementById('lName').value;
    var StudentID = document.getElementById("StudentID").value;
    var Course = document.getElementById('Course').value; 
    var PhoneNumber = document.getElementById('Pnumber').value; 

    var Hnumber = document.getElementById('Hnumber').value;
    var street = document.getElementById('street').value;
    var brgy = document.getElementById('brgy').value;
    var city = document.getElementById('city').value; 

    var Father_Name = document.getElementById('Father-Name').value;
    var Father_Number = document.getElementById('Father-Number').value; 
     
 
    const student_info = {
      fName : firstName, 
      mName : middleName, 
      lName : lastName,
      SID : StudentID, 
      Course : Course, 
      number: PhoneNumber,

      Hnumber: Hnumber, 
      street:street, 
      Brgy: brgy, 
      City: city,
      FatherName : Father_Name, 
      FatherNumber : Father_Number 
    }
    
    var jsonString = JSON.stringify(student_info);  
    localStorage.setItem('info', jsonString); 
     
    document.getElementById("ID-style").style.display = "block";
 
  });





























































    