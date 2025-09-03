function checkSchool() {
  const age = parseInt(document.getElementById("ageInput").value);
  const result = document.getElementById("result");

  if (isNaN(age) || age < 0) {
    result.textContent = "Please enter a valid age.";
    return;
  }

  let message = "";

  if (age >= 0 && age <= 3) {
    message = "Your child should be in Nursery or Playgroup.";
  } else if (age >= 4 && age <= 5) {
    message = "Your child should be in Reception (Early Years Foundation Stage).";
  } else if (age >= 5 && age <= 10) {
    message = "Your child should be in Primary School (Key Stage 1 & 2).";
  } else if (age >= 11 && age <= 16) {
    message = "Your child should be in Secondary School (Key Stage 3 & 4).";
  } else if (age >= 17 && age <= 18) {
    message = "Your child should be in College (Sixth Form).";
  } else if (age >= 19 && age <= 22 || (age >= 18 && age <= 30 && age > 17)) {
    message = "Your child is likely to be in University.";
  } else if (age > 30) {
    message = "They may be pursuing post-graduate education or working.";
  } else {
    message = "Please enter a valid age.";
  }

  result.textContent = message;
}
