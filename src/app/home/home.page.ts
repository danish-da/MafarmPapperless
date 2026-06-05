import { Component } from '@angular/core';
import { AlertController, NavController } from '@ionic/angular';
import { ServiceService } from '../service.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  horizontalText: any = "Welcome to Manappuram Finance Limited Family!!!";
  empDetails: any = "";
  userId: any;
  title: any = "";

  slidelist = [{ img: "/assets/imgs/" }];
  empName:any;

  sessionId:any;
  constructor( public navCtrl: NavController,public service: ServiceService,public alertCtrl: AlertController) { }

  ngOnInit() {

    this.empName = localStorage.getItem("username");
  
  }

  logout() {
    this.showAlert();
  }
  async showAlert() {
    const alert = this.alertCtrl.create({
      header: '',
      cssClass: 'alertCustomCss',
      subHeader: 'Are you sure to Logout?.',
      backdropDismiss: false,
      buttons: [
        {
          text: 'NO',
          handler: () => {
            console.log('Disagree clicked');
          }
        },
        {
          text: 'YES',
          handler: () => {
            this.service.logout();
            this.navCtrl.navigateRoot('/login');
            console.log('Agree clicked');
          }
        }
      ]
    });
    (await alert).present();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad FirstPage');
  }

  Open() {
        
    this.navCtrl.navigateForward('/note-home');


  }







}
