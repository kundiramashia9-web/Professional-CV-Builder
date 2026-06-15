const photoInput = document.getElementById("photo");

photoInput.addEventListener("change", function(){

const file = this.files[0];

if(file){

const reader = new FileReader();

reader.onload = function(e){

document.getElementById("preview-photo").src =
e.target.result;

}

reader.readAsDataURL(file);

}

});

function updatePreview(){

document.getElementById("preview-name").innerText =
document.getElementById("name").value;

document.getElementById("preview-email").innerText =
document.getElementById("email").value;

document.getElementById("preview-phone").innerText =
document.getElementById("phone").value;

document.getElementById("preview-summary").innerText =
document.getElementById("summary").value;

document.getElementById("preview-education").innerText =
document.getElementById("education").value;

document.getElementById("preview-skills").innerText =
document.getElementById("skills").value;

}

document.querySelectorAll("input, textarea")
.forEach(field => {

field.addEventListener("keyup",
updatePreview);

});

function downloadPDF(){

const cv = document.getElementById("cv-preview");

html2pdf()
.from(cv)
.save("MyCV.pdf");

}