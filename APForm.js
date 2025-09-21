emailjs.init("nLlWZoRbxn6CaZ-J8"); // Your Public Key

const serviceId = "GMAILAGRPROJ"; // Replace with your Service ID
const templateId = "template_n5hmsi7"; // Replace with your Template ID

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent default form submission

  const username = document.getElementById("uname").value;
  const gmail = document.getElementById("gmail").value;
  const address = document.getElementById("address").value;

  const templateParams = {
    user_name: username,
    user_email: gmail,
    user_address: address,
  };

  emailjs.send(serviceId, templateId, templateParams).then(
    function (response) {
      console.log("SUCCESS!", response.status, response.text);
      alert("Email sent successfully!");
    },
    function (error) {
      console.log("FAILED...", error);
      alert("Email failed to send. Please try again later.");
    }
  );
});
