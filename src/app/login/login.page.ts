import { Component, HostListener, OnInit } from '@angular/core';
import { ServiceService } from '../service.service';
import { Router } from '@angular/router';
import { AlertController, NavController, Platform } from '@ionic/angular';
import { App } from '@capacitor/app';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,

})
export class LoginPage implements OnInit {
  click: any = 0;
  password: string = "";
  passwordType: any = "password";
  userId: any = "";
  passwordIcon: any = "notEye";
  logincheck: any = [];
  logdetails: any = [];

  vcheck: any;
  v_value: any = "";

  sessiondata: any = [];
  sessionid: any;
  constructor(public service: ServiceService, public router: Router, public platform: Platform, public navCtrl: NavController, public alertCtrl: AlertController) { }

  ngOnInit() {
    this.click = 0;
    this.appversion();
  }
  @HostListener('paste', ['$event']) blockPaste(e: KeyboardEvent) {
    e.preventDefault();
  }

  @HostListener('copy', ['$event']) blockCopy(e: KeyboardEvent) {
    e.preventDefault();
  }

  @HostListener('cut', ['$event']) blockCut(e: KeyboardEvent) {
    e.preventDefault();
  }

  ionViewDidEnter() {
    this.platform.backButton.subscribeWithPriority(0, () => {
      if (this.router.url === '/login') {
        App.exitApp();
      }
    });
  }
  ionViewWillEnter() {
    this.service.localStorageClear();
  }

  appversion() {
    this.service.Version_check("").then(data => {
      this.vcheck = data;
      console.log("App Version is:" + this.vcheck.version);
      this.v_value = this.vcheck.version;
      if (this.v_value == "1.0") {

      }
      else {
        this.showClose();
      }
    })
      .catch((err) => { 
        console.error("Version check failed:", err);
         this.service.presentAlert("Failed","Version check failed. Please try again."); 
        });
  }
  async showClose() {
    let actionSheet = this.alertCtrl.create({
      header: 'Alert',
      message: 'Update is available..! Please Install Latest Version.',
      cssClass: 'alertCustomCss',
      backdropDismiss: false,
      buttons: [
        {
          text: 'OK',
          handler: () => {
            console.log('Agress clicked');
            this.clickLink()
            // this.platform.exitApp();
            App.exitApp();
          }
        }
      ]
    });
    (await actionSheet).present();
  }
  clickLink() {
    console.log("OPEN URL")
    // let viewUrl = 'https://gen.mactech.net.in/VirtualOfficeMACOMLiveApk/';
    // let viewUrl = 'https://mac.mactech.net.in/GroupPaperlessAPK/Group_paperles_1.1.apk'; //UAT
    let viewUrl = 'https://gen.mactech.net.in/GroupPaperlessAPK/Group_paperles_1.1.apk'; //Live




    // window.open(viewUrl,'_blank','location=yes');
    window.open(viewUrl, '_system');
  }

  continue() {
    console.log(`UserID ---> ${this.userId}&${this.password}`);
    if (this.userId != "" && this.password != "") {
      this.service.EmpLogin(this.userId, this.password).then(data => {
        this.logincheck = data;
        this.sessionid=data.SessionId.trim();
        localStorage.setItem("loggedSessionId", this.sessionid);
        

        if (this.logincheck.status === "111") {
          // ✅ Continue with employee details
          this.service.GetEmpDetails(this.userId, this.password).then(data => {
            this.logdetails = data;
            const empdata = this.logdetails.result.split("~");
  
            if (empdata.length > 4) { // Ensure data array has enough elements
              console.log(`Details: ${empdata[3]}, ${empdata[4]}`);
              localStorage.setItem("empcode", empdata[2]);
              localStorage.setItem("username", empdata[3]);
              localStorage.setItem("userdept", empdata[4]);
              localStorage.setItem("logdata", "1");
              this.navCtrl.navigateForward('/home');
            } else {
              console.error("Unexpected data format from GetEmpDetails.");
            }
          }).catch(error => {
            console.error("Error fetching employee details: ", error);
            this.service.presentAlert("Error", "Failed to fetch employee details. Please try again.");
          });
  
        } else {
          this.service.presentAlert("Message", "Invalid credentials");
        }
      }).catch(error => {
        console.error("Login error:", error);
        this.service.presentAlert("Message", "Login failed. Please try again.");
      });
    } else {
      this.service.presentAlert("Message", "Please enter credentials.");
    }
  }
  

  // continue() {
  //   console.log(`UserID ---> ${this.userId}&${this.password}`);
  //   if (this.userId != "" && this.password != "") {
  //     this.service.EmpLogin(this.userId, this.password).then(data => {
  //       this.logincheck = data;

  //       if (this.logincheck.status === "111") {
  //         this.service.GetEmpDetails(this.userId, this.password).then(data => {
  //           this.logdetails = data;
  //           const empdata = this.logdetails.result.split("~");

  //           if (empdata.length > 4) { // Ensure data array has enough elements
  //             console.log(`Details: ${empdata[3]}, ${empdata[4]}`);
  //             localStorage.setItem("empcode", empdata[2]);
  //             localStorage.setItem("username", empdata[3]);
  //             localStorage.setItem("userdept", empdata[4]);
  //             localStorage.setItem("logdata", "1");
  //             this.navCtrl.navigateForward('/home');
  //           } else {
  //             console.error("Unexpected data format from GetEmpDetails.");
  //           }
  //         }).catch(error => {
  //           console.error("Error fetching employee details: ", error);
  //           this.service.presentAlert("Error", "Failed to fetch employee details. Please try again.");
  //         });
  //       } else {
  //         this.service.presentAlert("Failed", "Please check your login credentials & try again.");
  //       }
  //     }).catch(error => {
  //       console.error("Login error: ", error);
  //       this.service.presentAlert("Error", "Login failed. Please try again.");
  //     });
  //   } else {
  //     this.service.presentAlert("Message", "Please enter credentials.");
  //   }
  // }
}
