fetch("http://localhost:3000/api/profile")
        .then(res => res.json())
        .then(data => {
            document.getElementById("fullname").innerText = "ชื่อจริง : " + data.fullname;
            document.getElementById("nickname").innerText = "ชื่อเล่น : " + data.nickname;
        })