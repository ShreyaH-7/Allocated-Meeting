function addMeeting() {
    var name=document.getElementById("name").value;
    var email=document.getElementById("email").value;
    var date=document.getElementById("date").value;
    var time=document.getElementById("time").value;

    if(name=="" || email=="" || date=="" || time==""){
        alert("Please fill the fields")
        return;
    }

    var meetingCard=document.createElement("div");
    meetingCard.className="meeting-card";

    var meeting=document.createElement("p");
    meeting.innerHTML=
    "Meeting allocated for <br/>"+
     "Name: "+name+"<br/>Email: "+email+"<br/>Date: "+date+" at "+time;

    var deleteButton=document.createElement("button");
    deleteButton.innerHTML="Delete";
    deleteButton.onclick=function(){
        meetingCard.remove();
    }

    meetingCard.appendChild(meeting);
    meetingCard.appendChild(deleteButton);
    document.getElementById("result").appendChild(meetingCard);

    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("date").value="";
    document.getElementById("time").value="";
}
