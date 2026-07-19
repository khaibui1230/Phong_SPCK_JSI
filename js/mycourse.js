import { auth, db } from "./firebase.js";
import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const courseList = document.getElementById("courseList");
const userEmail = document.getElementById("userEmail");

// Theo dõi trạng thái đăng nhập của người dùng
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    userEmail.textContent = user.email;
    loadCourses(user.uid);
});

// Hàm tải danh sách khóa học từ Firestore Subcollection
async function loadCourses(uid) {
    courseList.innerHTML = "";

    try {
        const snapshot = await getDocs(
            collection(db, `users/${uid}/courses`)
        );

        if (snapshot.empty) {
            courseList.innerHTML = `
                <div class="card">
                    <h3>📚 Chưa có khóa học</h3>
                    <p>Bạn chưa đăng ký khóa học nào.</p>
                    <button class="btn" onclick="location.href='index.html'">
                        Khám phá ngay
                    </button>
                </div>
            `;
            return;
        }

        snapshot.forEach((doc) => {
            const data = doc.data();
            const docId = doc.id;
            
            // Mapping cho dữ liệu cũ
            const oldCourseMapping = {
                "python": { name: "Python Beginner", link: "python.html" },
                "react": { name: "ReactJS Cơ Bản", link: "reactjs.html" },
                "uiux": { name: "UI/UX Design", link: "uiux.html" },
                "javascript": { name: "JavaScript Cơ Bản", link: "javascript.html" },
                "htmlcss": { name: "HTML & CSS Cơ Bản", link: "htmlcss.html" },
                "nodejs": { name: "Node.js Cơ Bản", link: "nodejs.html" }
            };
            
            let courseName = data.course;
            let link = data.link;
            
            // Nếu là dữ liệu cũ (không có course/link), dùng docId để map
            if (!courseName || !link) {
                const mapped = oldCourseMapping[docId];
                if (mapped) {
                    courseName = mapped.name;
                    link = mapped.link;
                } else {
                    courseName = "Khóa học không xác định";
                    link = "index.html";
                }
            }

            courseList.innerHTML += `
                <div class="card">
                    <h3>${courseName}</h3>
                    <p>Tiến độ: ${data.progress}%</p>
                    <progress 
                        value="${data.progress}" 
                        max="100" 
                        style="width:100%; height:18px; margin:15px 0;">
                    </progress>
                    <button class="btn" onclick="location.href='${link}'">
                        Tiếp tục học
                    </button>
                </div>
            `;
        });
        
    } catch (error) {
        console.error("Lỗi khi tải khóa học:", error);
        courseList.innerHTML = `<p style="color: red;">Đã xảy ra lỗi khi tải dữ liệu khóa học.</p>`;
    }
}

// Hàm đăng xuất toàn cục
window.logout = function () {
    signOut(auth).then(() => {
        window.location.href = "login.html";
    }).catch((error) => {
        console.error("Lỗi khi đăng xuất:", error);
    });
};