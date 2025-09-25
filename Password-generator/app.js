var userinput =prompt("please enter your password length");
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
var password = "";
var length = userinput;  // password kitne characters ka ho

for (var i = 0; i < length; i++) {
  var randomIndex = Math.floor(Math.random() * chars.length);
  password += chars[randomIndex];
}

document.write("Aapka random password hai: " + password);
