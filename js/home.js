import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const userEmail = document.getElementById("userEmail");

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    if(userEmail){

        userEmail.textContent = user.email;

    }

});

window.logout = function(){

    signOut(auth)
    .then(() => {

        alert("Đăng xuất thành công!");

        window.location.href = "login.html";

    })
    .catch((error) => {

        alert(error.message);

    });

}