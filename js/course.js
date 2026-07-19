import { auth, db } from "./firebase.js";

import {
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

let currentUser = null;

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    currentUser = user;

});

const courseMapping = {
    "python": { name: "Python Beginner", link: "python.html" },
    "react": { name: "ReactJS Cơ Bản", link: "reactjs.html" },
    "uiux": { name: "UI/UX Design", link: "uiux.html" },
    "javascript": { name: "JavaScript Cơ Bản", link: "javascript.html" },
    "htmlcss": { name: "HTML & CSS Cơ Bản", link: "htmlcss.html" },
    "nodejs": { name: "Node.js Cơ Bản", link: "nodejs.html" }
};

window.enrollCourse = async function(courseCode){
    console.log("enrollCourse called with:", courseCode);
    console.log("currentUser:", currentUser);

    if(!currentUser){
        alert("Vui lòng đăng nhập!");
        return;
    }

    const courseInfo = courseMapping[courseCode];
    console.log("courseInfo:", courseInfo);
    if (!courseInfo) {
        alert("Khóa học không hợp lệ!");
        return;
    }

    try {
        const courseRef = doc(
            db,
            "users",
            currentUser.uid,
            "courses",
            courseCode
        );
        console.log("courseRef:", courseRef);

        console.log("Getting doc...");
        const snap = await getDoc(courseRef);
        console.log("snap.exists():", snap.exists());

        if(snap.exists()){
            alert("Bạn đã đăng ký khóa học này rồi!");
            return;
        }

        console.log("Setting doc...");
        await setDoc(courseRef,{
            course: courseInfo.name,
            link: courseInfo.link,
            progress: 0
        });
        console.log("Doc set successfully!");

        alert("🎉 Đăng ký khóa học thành công!");
        window.location.href = "mycourse.html";
    } catch (error) {
        console.error("Lỗi trong enrollCourse:", error);
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
        alert("Lỗi: " + (error.message || JSON.stringify(error)));
    }
}