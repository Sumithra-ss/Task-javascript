var name = document.getElementById('name');
var pw = document.getElementById('pw');

// storing input from register-form
function store() {
    localStorage.setItem('name', name.value);
    localStorage.setItem('pw', pw.value);
}

// check if stored data from register-form is equal to entered data in the   login-form
function check() {

    // stored data from the register-form
    alert('welcome')
       const storedObjectString = localStorage.getItem('registeredUsers');
    const retrievedJsonString = localStorage.getItem('registeredUsers');
    const retrievedObjects = JSON.stringify(retrievedJsonString);
    alert(typeof(retrievedObjects))
    
    const name=retrievedObjects.userName
alert(retrievedObjects)

    
    console.log(retrievedObject); // Will be the object or null

    var storedName = localStorage.getItem("username")
    
    var storedPw = localStorage.getItem('password')
    alert(storedName,storedPw)

    // entered data from the login-form
    var userName = document.getElementById('userName');
    var userPw = document.getElementById('userPw');
    alert(userName,userPw)

    // check if stored data from register-form is equal to data from login form
    if(userName.value == storedName && userPw.value == storedPw) {
        alert('You are loged in.');
    }else {
        alert('ERROR.');
    }

}
