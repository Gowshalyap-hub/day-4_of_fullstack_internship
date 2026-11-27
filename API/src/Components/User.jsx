// import { useState, useEffect } from "react";
// import axios from "axios";
// // function User() {
// //     const [users, setUsers] = useState([]);

// //     useEffect(() => {
// //         fetch("https://jsonplaceholder.typicode.com/todos") // not only for getting we aslo used for puut
// //             .then(response => response.json())
// //             .then(data => setUsers(data))
// //             .catch(error => console.log(error));
// //     }, []);

// //     return (
// //         <div>
// //             <h1>TODOS</h1>

// //             {users.slice(0,20).map(user => (
// //                 <p key={user.id}>
// //                     {user.title} - {user.completed ? "Completed" : "Pending"}
// //                 </p>
// //             ))}
// //         </div>
// //     );
// // }

// function studentdetails(){
// function getUser(){
//     const [users, setUsers] = useState([]);

// useEffect(() => {
//         axios.get("https://jsonplaceholder.typicode.com/users") // not only for getting we aslo used for put
//             .then(response => console.log("users: ",response.data))
//             .catch(error => console.log(error));
//     }, []);

//     // return (
//     //     <div>
//     //         <h1>Users</h1>
//     //         {users.map(user => (
//     //             <p key={user.id}>
//     //                 {user.name} 
//     //             </p>
//     //         ))}
//     //     </div>
//     // )
// }

// function addUser(){
//     const [users, setUsers] = useState([]);

// useEffect(() => {
//         axios.post("https://jsonplaceholder.typicode.com/users",{
//             name:"gowshi",
//             email:"gowshi@gmail.com"
//         }) 
//             .then(response => console.log("Added: ",response.data))
//             .catch(error => console.log(error));
//     }, []);
// }

// function updateUser(){
//     const [users, setUsers] = useState([]);

// useEffect(() => {
//         axios.put("https://jsonplaceholder.typicode.com/user1",{
//             name:"gowshi",
//             email:"gowshi@gmail.com"
//         }) 
//             .then(response => console.log("Added: ",response.data))
//             .catch(error => console.log(error));
//     }, []);
// }


// }

// export default studentdetails;


import { useState, useEffect } from "react";
import axios from "axios";

function StudentDetails() {

    const [users, setUsers] = useState([]);

    // GET - Fetch users
    function getUser() {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                setUsers(response.data);
                console.log("Users:", response.data);
            })
            .catch(error => console.log(error));
    }

    // POST - Create user
    function addUser() {
        axios.post("https://jsonplaceholder.typicode.com/users", {
            name: "gowshi",
            email: "gowshi@gmail.com"
        })
        .then(response => console.log("Added:", response.data))
        .catch(error => console.log(error));
    }

    // PUT - Update user
    function updateUser() {
        axios.put("https://jsonplaceholder.typicode.com/users/1", {
            name: "updated",
            email: "updated@gmail.com"
        })
        .then(response => console.log("Updated:", response.data))
        .catch(error => console.log(error));
    }


    return (
        <div>
            <h1>Student Details</h1>

            <button onClick={getUser}>GET</button>
            <button onClick={addUser}>POST</button>
            <button onClick={updateUser}>PUT</button>


        </div>
    );
}

export default StudentDetails;
