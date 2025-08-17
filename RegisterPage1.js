        document.getElementById("SUTC").addEventListener("click",async(e)=>{
        e.preventDefault();
      
         
        const donorName = document.getElementById("donorName").value;
        const donorAge = document.getElementById("donorAge").value;
        const donorEmail = document.getElementById("donorEmail").value;
        const donorPhone = document.getElementById("donorPhone").value;
        const donorLocation = document.getElementById("donorLocation").value;
        const donorBloodGroup = document.getElementById("donorBloodGroup").value;
        const donorPassword = document.getElementById("donorPassword").value;
        const donorConfirmPassword = document.getElementById("donorConfirmPassword").value;

        try {
    // send data to backend
    const response = await fetch("http://localhost:3002/api/save-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ donorName, donorAge, donorEmail, donorPhone, donorLocation, donorBloodGroup, donorPassword, donorConfirmPassword })
    });

    if (!response.ok) {
      throw new Error("Network response was not ok " + response.statusText);
    }

    const data = await response.json();
    console.log("Server response:", data);

    alert("✅ Registration successful!");
  } catch (error) {
    console.error("Error:", error);
    alert("Failed to register. Check console for details.");
  }
});
        
        
      

      
    const div1 = document.createElement("div");
    const div2 = document.createElement("div");
    div1.style.cssText='cursor: pointer; height:100%; border-bottom: 5px solid rgb(143, 2, 2); width:140px; position:absolute;top:0;bottom:0;display:block';
    div2.style.cssText='cursor: pointer; height:100%; border-bottom: 5px solid rgb(143, 2, 2); width:140px; position:absolute;top:0;bottom:0;display:none';
    let Donor = document.getElementById("Donor");
    Donor.appendChild(div1);
    let Institution = document.getElementById("Institution");
    Institution.appendChild(div2);

    document.getElementById("Donor").addEventListener("click", function(){
      div1.style.display = "block";
      div2.style.display = "none";
      donorInformation.style.display = "block"
      InstitutionInformation.style.display = "none"
    });

    document.getElementById("Institution").addEventListener("click", function(){
      div1.style.display = "none";
      div2.style.display = "block";
      donorInformation.style.display = "none"
      InstitutionInformation.style.display = "block"
    });

    document.getElementById("backHome").addEventListener("click",function(){
      window.location.href="index.html";
    });