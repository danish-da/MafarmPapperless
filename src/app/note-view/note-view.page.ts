import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ServiceService } from '../service.service';
import { AlertController, NavController, NavParams, LoadingController, Platform } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FileOpener } from '@capacitor-community/file-opener';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

@Component({
  selector: 'app-note-view',
  templateUrl: './note-view.page.html',
  styleUrls: ['./note-view.page.scss'],
  standalone: false,

})
export class NoteViewPage implements OnInit {

  cancelbutton: any;
  empCode: any;
  search: any;
  searchdts: any = [];
  user_id: any;
  logname: any;
  notedata: any = [];
  noteid: any = [];
  noteid1: any = [];
  approverlist: any = [];
  hide1: any = 0;
  hide2: any = 0;
  noteid_ser: any = [];
  status: any;
  pageid: any;
  contenturl: any;
  attachment: any = [];
  Remarks: any;
  notefrom: any;
  attachcount: any;
  contentstring: any;
  filehtml: any;
  constructor(public navCtrl: NavController, public navParams: NavParams, public alertCtrl: AlertController,
    public service: ServiceService, private _sanitizationService: DomSanitizer, private route: ActivatedRoute,
    private httpClient: HttpClient,public loadingCtrl: LoadingController,private platform: Platform) {


  }
  ngOnInit() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      console.log('Phone back button clicked'); // Optional log for debugging
      this.navCtrl.back(); // Navigate back
    });
    this.user_id = localStorage.getItem("empcode");


    this.route.queryParams.subscribe(params => {
      this.notedata = params['note'];
      this.attachcount = params['attach'];
      this.notefrom = params['from'];

      console.log('Passed Note ID:', this.noteid);
      console.log('Passed Attach:', this.attachcount);
      console.log('Passed From:', this.notefrom);
    });

    console.log('noteid paperless prjsfgsfgbsfb:' + JSON.stringify(this.notedata));


    this.service.note_search1(this.user_id, this.notedata).then(data => {
      this.searchdts = data;
      console.log(JSON.stringify(this.searchdts))

      this.service.approver_list1("0", "8", this.notedata).then(data => {
        this.approverlist = data;
        console.log('noteid paperless prj:' + JSON.stringify(this.approverlist));

        this.service.notecontent1(this.user_id, this.notedata).then(data => {
          this.contentstring = data;

          let code = this.contentstring.replace('\n', "");
          this.filehtml = this._sanitizationService.bypassSecurityTrustHtml(code)

        })

      })

    })


  }



  ionViewDidLoad() {
    console.log('ionViewDidLoad NoteViewPage');
  }


  note_workflow() {
    console.log('NoteListPage id:' + this.notedata);
    this.navCtrl.navigateForward('/note-workflow', {
      queryParams: { note: this.notedata }
    });
  }

  async opendoc(filename: any) {
    const loader = await this.loadingCtrl.create({
      message: 'Loading...',
      spinner: 'crescent', // Choose a spinner style; optional
    });

    try {
      // Show the spinner
      await loader.present();

        // const url = 'https://aas.asirvad.com/ASEBWEBSERVICE/images/' + filename;
      // const url = "https://amfluat.macom.in/ASEBWEBSERVICE/images/" + filename; // Asirvad UAT

      // const url = 'https://uat.mahofin.in/MahoEBWebService/Images/' + filename;    // Group Companies UAT
      // const url = "https://gen.mactech.net.in/EBWebService/images/" + filename; // Group Companies Live
      // const url = "https://gen.mactech.net.in/MobApp_group_public/images/" + filename; // Group Companies Live 2
      const url = "https://gen.mactech.net.in/GroupPaperlessPublic/images/" + filename; // Group Companies Live 3



      // const url = "https://uatonline.maben.in/EBWebService/images/" + filename; // UAT CGP MABEN 







      const response = await this.httpClient.get(url, { responseType: 'blob' }).toPromise();

      if (response instanceof Blob) {
        const reader = new FileReader();
        reader.readAsDataURL(response);
        reader.onloadend = async () => {
          const base64data = reader.result as string;

          console.log('Extracted Base64:', base64data);

          if (base64data.startsWith('data:application/pdf')) {
            await this.saveAndOpenFile(base64data, 'application/pdf', 'pdf');
          } else if (base64data.startsWith('data:image/jpeg')) {
            await this.saveAndOpenFile(base64data, 'image/jpeg', 'jpg');
          } else if (base64data.startsWith('data:image/png')) {
            await this.saveAndOpenFile(base64data, 'image/png', 'png');
          } else if (base64data.startsWith('data:application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
            await this.saveAndOpenFile(base64data, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'docx');
          } else if (base64data.startsWith('data:application/msword')) {
            await this.saveAndOpenFile(base64data, 'application/msword', 'doc');
          } else if (base64data.startsWith('data:application/vnd.openxmlformats-officedocument.presentationml.presentation')) {
            await this.saveAndOpenFile(base64data, 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'pptx');
          } else if (base64data.startsWith('data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
            await this.saveAndOpenFile(base64data, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'xlsx');
          } else {
            console.error('Unsupported file type');
            this.service.presentAlert("Message", "Unsupported Document Type!");
          }

          // Hide the spinner after opening the file
          await loader.dismiss();
        };
      } else {
        console.error('Invalid response: Not a Blob');
        this.service.presentAlert("Message", "Invalid Response, Not A Blob!");
        await loader.dismiss(); // Hide the spinner
      }
    } catch (error) {
      console.error('Error fetching the file:', error);
      this.service.presentAlert("Message", "No Document Found..!");
      await loader.dismiss(); // Hide the spinner
    }
  }

  async saveAndOpenFile(base64String: string, mimeType: string, extension: string) {
    const fileName = `file_${Date.now()}.${extension}`;

    try {
      const savedFile = await Filesystem.writeFile({
        path: fileName,
        data: base64String.split(',')[1],
        directory: Directory.Documents,
      });

      console.log('File saved at:', savedFile.uri);

      await FileOpener.open({
        filePath: savedFile.uri,
        contentType: mimeType,
      });

      console.log('File opened successfully');
    } catch (error) {
      console.error('Error saving/opening file:', error);
    }
  }



  opencontent() {
    if (this.hide1 == 0) {
      this.hide2 = 0;
      this.hide1 = 1;
    }
    else {
      this.hide1 = 0;

    }
  }

  viewattachment() {
    if (this.hide2 == 0) {
      this.hide1 = 0;

      this.service.Attachments_list1(this.notedata).then(data => {
        this.attachment = data;
        if (this.attachment.length < 1) {
          this.service.presentAlert("Message", "No Attachments Available");
        }
        else {
          this.hide2 = 1;
        }
        console.log("Content is :" + JSON.stringify(this.attachment))
      })

    }
    else {
      this.hide2 = 0;
    }
  }



  delete() {
    if (this.Remarks == "" || this.Remarks == undefined || this.Remarks == null) {
      this.service.presentAlert("Message", "please entry Remark");
    }
    else {
      this.service.note_delete1(this.notedata, this.user_id, this.Remarks).then(data => {
        this.cancelbutton = data;
        console.log("cancellnklnnnln: ", +this.cancelbutton);

        this.showConfirm(this.cancelbutton.pwa_notifi[0].STATUS1.split('µ')[1]);


      })

    }
  }

  async showConfirm(Msg: any) {
    const confirm = await this.alertCtrl.create({
      header: 'Message',
      message: Msg,
      cssClass: 'alertCustomCss',
      backdropDismiss: false,
      buttons: [
        {
          text: 'OK',
          handler: () => {
            // Navigate to /note-home and clear the navigation stack
            this.navCtrl.navigateRoot('/note-home', { replaceUrl: true });
          }
        }
      ]
    });
    await confirm.present();
  }


  exit() {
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
