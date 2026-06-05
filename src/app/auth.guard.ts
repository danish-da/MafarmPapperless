// import { Injectable } from '@angular/core';
// import { CanActivate, Router } from '@angular/router';
// import { ServiceService } from './service.service';
// @Injectable({
//   providedIn: 'root'
// })
// export class AuthGuard implements CanActivate {

//   constructor(private router: Router, private rest: ServiceService) {}

//   canActivate(): boolean {
//     const logdata = localStorage.getItem("logdata");
//     const loginTime = localStorage.getItem("loginTime");

// y    if (logdata !== "1" || !loginTime) {
//       this.router.navigate(['/login']);
//       return false;
//     }

//     // ⏱ Expire after 30 minutes
//     const now = Date.now();
//     const maxSession = 30 * 60 * 1000; // 30 minutes in ms

//     if ((now - parseInt(loginTime, 10)) > maxSession) {
//       this.rest.logout(); 
//       return false;
//     }

//     // ✅ Session is valid
//     return true;
//   }
// }
