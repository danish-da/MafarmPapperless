import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {}
}


// import { Component } from '@angular/core';
// import { Platform, NavController } from '@ionic/angular';
// import { ServiceService } from './service.service';

// @Component({
//   selector: 'app-root',
//   templateUrl: 'app.component.html',
//   styleUrls: ['app.component.scss'],
//   standalone: false,
// })
// export class AppComponent {
//   constructor(
//     private platform: Platform,
//     private navCtrl: NavController,
//     private service: ServiceService
//   ) {
//     this.platform.ready().then(() => {
//       this.checkSession();

//       // Run check every 1 minute while app is open
//       setInterval(() => {
//         this.checkSession();
//       }, 60000); // 60,000 ms = 1 minute
//     });

//     this.platform.resume.subscribe(() => {
//       this.checkSession();
//     });
//   }

//   checkSession() {
//     const startTime = localStorage.getItem("sessionStartTime");
//     if (!startTime) {
//       this.navCtrl.navigateRoot('/login');
//       return;
//     }

//     const now = new Date().getTime();
//     const loginTime = new Date(startTime).getTime();
//     const diffMinutes = (now - loginTime) / (1000 * 60);

//     if (diffMinutes >= 5) {   // ✅ Expire after 5 minutes
//       const sessionId = localStorage.getItem("loggedSessionId");
//       const userId = localStorage.getItem("empcode")!;

//       if (sessionId && userId) {
//         this.service.session_Logout(sessionId, userId).then(() => {
//           console.log("Expired session terminated on server.");
//         }).catch(err => {
//           console.error("Error terminating expired session:", err);
//         });
//       }

//       this.clearSession();
//       this.navCtrl.navigateRoot('/login');
//     }
//   }

//   clearSession() {
//     localStorage.removeItem("loggedSessionId");
//     localStorage.removeItem("sessionStartTime");
//     localStorage.removeItem("empcode");
//     localStorage.removeItem("username");
//     localStorage.removeItem("userdept");
//     localStorage.removeItem("logdata");
//   }
// }
