function sendMail() {
    const templateParms = {
        first_name: document.querySelector("#first_name").value,
        last_name: document.querySelector("#last_name").value,
        father: document.querySelector("#father_name").value,
        DOB: document.querySelector("#DOB").value,
        contact_no: document.querySelector("#contact_no").value,
        gmail: document.querySelector("#gmail").value,
        Gender: document.querySelector('input[name="Gender"]:checked')?.value,
        course: document.querySelector("#course").value,
        city: document.querySelector("#city").value,
        Address: document.querySelector("#Address").value,
    };
    emailjs.send("service_gb0ut1h", "template_nn63pla", templateParms)
        .then(function (res) {
            alert("Thank you for registering !");
        })
        .catch(function (error) { alert("Email not send"); });
}