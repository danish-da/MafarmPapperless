import { Component, OnInit } from '@angular/core';
import { AlertController, NavController, NavParams, Platform } from '@ionic/angular';
import { ServiceService } from '../service.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-note-workflow',
  templateUrl: './note-workflow.page.html',
  styleUrls: ['./note-workflow.page.scss'],
  standalone: false,

})
export class NoteWorkflowPage implements OnInit {

  noteid: any;
  approverlist: any = [];
  firm: any;
  constructor(public navCtrl: NavController, public navParams: NavParams, public service: ServiceService, public alertCtrl: AlertController,private route: ActivatedRoute,
    private platform: Platform
  ) { }

  ngOnInit() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      console.log('Phone back button clicked'); // Optional log for debugging
      this.navCtrl.back(); // Navigate back
    });
    this.route.queryParams.subscribe(params => {
      this.noteid = params['note'];
    });


    this.service.note_workflow1(this.noteid).then(data => {
      this.approverlist = data;
      if (this.approverlist.pwa_det == null || this.approverlist.pwa_det == "")
      {
        this.showConfirm("Note Work flow Not Available");
      }
      console.log("workflow:" + JSON.stringify(this.approverlist));
    })

  }

  async showConfirm(Msg: any) {
    const confirm = this.alertCtrl.create({
      header: 'Message',
      message: Msg,
      cssClass: 'alertCustomCss',
      backdropDismiss: false,
      buttons: [
        {
          text: 'OK',
          handler: () => {
            this.navCtrl.navigateForward('/note-home')
          }
        }
      ]
    });
    (await confirm).present();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoteWorkflowPage');
  }


exit(){
  this.navCtrl.back();

}

logout() {
  this.showAlert();
}
async showAlert() {
  const username=localStorage.getItem("username");
  const alert = this.alertCtrl.create({
    header: '',
    cssClass: 'alertCustomCss',
    subHeader: `Are you sure  ${username},you want to logout?`,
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


}
