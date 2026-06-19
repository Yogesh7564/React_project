import React from "react";

function ProfileCard() {
const student={
    name:"yogesh",
    age:20,
    gender:"male",
    status:"Active",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
}
  return (
       <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh"
      }}
    >
    <div style={{textAlign:"center",
    marginTop:"50px",
    backgroundColor:"pink",
    borderRadius:"10px",
    height:"500px",
    width:"400px"
    }}>
        <div style={{color:"red"}}></div>
    <h4>Student profile card</h4>
        <img src={student.image} 
        alt="profile" 
        style={{width:"200px",height:"200px"}}/>
        <p><strong>Name:</strong>{student.name}</p>
        <p><strong>Age:</strong>{student.age}</p>
        <p><strong>Gender:</strong>{student.gender}</p>
        <p><strong>Status:</strong>{student.status}</p>
        <p>
            <strong 
            style={{color:student.age > 18 ? "red" : "green"}}>
                Category:</strong>
            {student.age>18 ? "Adult" : "Minor" }
        </p>
    </div>
    </div>
  );
}

export default ProfileCard;