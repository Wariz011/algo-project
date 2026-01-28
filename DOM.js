const error_input = document.querySelector(".error");
const success_input = document.querySelector(".success");
const user_input = document.getElementById("user-input");
const email_input = document.getElementById("email-input");
const messages = document.getElementById("messages-input");
const click_button = document.getElementById("submit-button");
const input_content = document.getElementById("input");

click_button.addEventListener("click", function () {
  const user_value = user_input.value;
  const email_value = email_input.value;
  const message_value = messages.value;
  const input_value = input_content.value;
  if (user_value === "" || email_value === "" || message_value === "") {
    error_input.style.display = "block";
    error_input.textContent = "Empty (fill in the gaps)";
    setTimeout(function () {
      error_input.style.display = "none";
    }, 3000);
    return;
  }
  if (user_value === "" || user_value === undefined) {
    error_input.style.display = "block";
    error_input.textContent = "Name is empty";
    setTimeout(function () {
      error_input.style.display = "none";
    }, 3000);
    return;
  }

  if (email_value === "" || email_value === undefined || !user_value.includes("@")) {
    error_input.style.display = "block";
    error_input.textContent = "Email contain should contain @";
    setTimeout(function () {
      error_input.style.display = "none";
    }, 3000);
    return;
  }

  if (
    message_value === "" ||
    message_value === undefined ||
    message_value.length < 10
  ) {
    error_input.style.display = "block";
    error_input.textContent = "Message is at least 10 characters";
    setTimeout(function () {
      error_input.style.display = "none";
    }, 3000);
    return;
  }
  user_input.value = "";
  email_input.value = "";
  messages.value = "";
  input_content.value = "";
  // input_content.style.display="none"
  success_input.style.display = "block";
  success_input.textContent = "Thank you, your message has been sent";
  setTimeout(function () {
    success_input.style.display = "none";
  }, 4000);
});

function loginuser(username_parameter, password_parameter) {
  let username = username_parameter;
  let password = password_parameter;
  return (username, password);
}
loginuser("admin", "1234");
let errorinput = document.querySelector(".error-login");
let successinput = document.querySelector(".success-login");
let login_username = document.getElementById("login-username");
let login_password = document.getElementById("login-password");
let button_push = document.getElementById("login-button");
let username = "admin";
let password = "1234";
button_push.addEventListener("click", function (e) {
  e.preventDefault();
  let usernamevalue = login_username.value;
  let passwordvalue = login_password.value;
  if (
    usernamevalue === "" ||
    passwordvalue === "" ||
    passwordvalue === undefined
  ) {
    errorinput.style.display = "block";
    errorinput.textContent = "Empty (fill each gap)";
    setTimeout(function () {
      errorinput.style.display = "none";
    }, 3000);
    return;
  }
  if (usernamevalue !== username) {
    errorinput.style.display = "block";
    errorinput.textContent = "invalid username";
    errorinput.style.color = "white";
    setTimeout(function () {
      errorinput.style.display = "none";
    }, 3000);
    return;
  }
  if (passwordvalue !== password || passwordvalue.length < 4) {
    errorinput.style.display = "block";
    errorinput.textContent = "invalid passcode";
    errorinput.style.color = "white";
    setTimeout(function () {
      errorinput.style.display = "none";
    }, 3000);
    return;
  }
  login_username.value = "";
  login_password.value = "";
  successinput.style.display = "block";
  successinput.textContent = "Login successful";
  setTimeout(function () {
    successinput.style.display = "none";
  }, 4000);
});

const product = document.getElementById("product");
const error_product = document.querySelector(".error-product");
const success_product = document.querySelector(".success-product");
const quantity_input = document.getElementById("quantity-input");
const button_type = document.getElementById("button-type");

button_type.addEventListener("click", function () {
  let quantity_value = quantity_input.value;
  let product_value = product.value;
  if (quantity_value === "") {
    error_product.style.display = "block";
    error_product.textContent = "Empty (quantity is empty)";
    setTimeout(function () {
      error_product.style.display = "none";
    }, 3000);
    return;
  }
  if (product_value === "") {
    error_product.style.display = "block";
    error_product.textContent = "select from the selection untop";
    setTimeout(function () {
      error_product.style.display = "none";
    }, 3000);
    return;
  }
  product.value = "";
  quantity_input.value = "";
  success_product.style.display = "block";
  success_product.textContent = "selection successful";
  setTimeout(function () {
    success_product.style.display = "none";
  }, 3000);
  return;
});

const errorinformer = document.querySelector(".error-informer");
const successinformer = document.querySelector(".success-informer");
const userEmail = document.getElementById("user-email");
const check_box = document.getElementById("check-box");
const subscribe_button = document.getElementById("subscribe-button");
// console.log(errorinformer)
subscribe_button.addEventListener("click", function () {
  const userEmail_value = userEmail.value;
  const checkbox_value = check_box.checked;

  if (userEmail_value === "" || !checkbox_value) {
    errorinformer.style.display = "block";
    errorinformer.textContent = "Fill the gaps";
    setTimeout(function () {
      errorinformer.style.display = "none";
    }, 3000);
    return;
  }
  if(!userEmail_value.includes("@")){
    errorinformer.style.display = "block";
    errorinformer.textContent = "Check that you correctly fill the email."
    setTimeout(function(){
      errorinformer.style.display = "none"
    }, 3000)
    return;
  }
  userEmail.value = "";
  check_box.checked = "";
  successinformer.style.display = "block";
  successinformer.textContent = "Successful Inputs";
  setTimeout(function(){
    successinformer.style.display = "none"
  }, 3000)
});

const error_btn = document.querySelector(".error-btn");
const success_btn = document.querySelector(".success-btn");
const rating_input = document.getElementsByName("rating");
const comment_input = document.getElementById("comment");
const submit_Btn = document.getElementById("submitBtn");
let selectionrate = null;
console.log(
  error_btn,
  submit_Btn,
  rating_input,
  comment_input,
  submit_Btn,
)

submit_Btn.addEventListener("click", function(){
    const rating_value = rating_input.checked;
  // const comment_value = comment_input.value;
  for(i = 0; i < rating_input.length; i++){
    if(rating_input[i].checked){
      selectionrate = rating_input[i].value;
    }
  }
  if(selectionrate === null){
    error_btn.style.display = "block";
    error_btn.textContent = "select rating";
    setTimeout(function(){
      error_btn.style.display = "none";
    }, 3000)
    return;
  }
  success_btn.style.display = "block";
  success_btn.textContent = "Thank you! you rated us" + " " + selectionrate + " " + "star!";
  setTimeout(function(){
    success_btn.style.display = "none"
  }, 3000)
  return;
})