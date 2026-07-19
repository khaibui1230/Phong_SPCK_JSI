import { auth } from "./firebase.js";

import {

    createUserWithEmailAndPassword,

    signInWithEmailAndPassword,

    signOut,

    onAuthStateChanged

} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";



window.register = async function () {

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    try {

        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Đăng ký thành công!");

        window.location = "login.html";

    }

    catch(error){

        alert(error.message);

    }

};



window.login = async function(){

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    try{

        await signInWithEmailAndPassword(

            auth,

            email,

            password

        );

        alert("Đăng nhập thành công!");

        window.location = "index.html";

    }

    catch(error){

        alert(error.message);

    }

};



window.logout = async function(){

    await signOut(auth);

    window.location = "login.html";

};


window.checkLogin = function(){

    onAuthStateChanged(auth,(user)=>{

        if(!user){

            window.location = "login.html";

        }

    });

};