

// falsy and thruty
// hanya untuk perbandingan ===

let userRole = "admin";

// userRole === "admin" = true
switch(userRole){
    case "admin":
        console.log(`Login dashboard admin karena anda ${userRole}`)
        // harus menggunakan break
        break
    case "user":
        console.log(`Dashboard User ${userRole}`);
        break
    default:
        console.log("admin bukan user bukan")
}