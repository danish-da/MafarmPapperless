import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { AlertController, LoadingController, ModalController, NavController, NavParams, Platform } from '@ionic/angular';
import { ServiceService } from '../service.service';
import { App } from '@capacitor/app';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FileOpener } from '@capacitor-community/file-opener';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

@Component({
  selector: 'app-note-detail',
  templateUrl: './note-detail.page.html',
  styleUrls: ['./note-detail.page.scss'],
  standalone: false,

})
export class NoteDetailPage implements OnInit {


  @ViewChild("test")
  testdiv!: ElementRef;

  hide1: any = "";
  hide2: any = "";
  note2: any = "";
  status: any;
  user_id: any;
  noteid: any = "";
  orderid: any;
  recStatus: any;
  Remarks: any;
  order_id: any;
  logname: any;
  details: any = [];
  approverlist: any = [];
  forwardhide: any;
  contenturl: any;
  attachment: any = [];
  workflow: any;
  para_seq: any;
  returnhide: any;
  name: any;
  return1: any = [];
  empdata: any = "";
  returncode: any;
  forwardcode: any;
  confirmhide: any;
  empcode: any;
  forwarded: any = [];
  forwardname: any = "";
  requestor: any;
  createdby: any;
  searchname: any;
  searchlist: any = [];
  returncheck: any;
  need: any;
  notestatus: any;
  attachcount: any;
  firm: any;
  contentstring: any;
  blob: any;
  filehtml: any;
  editcondent: any = [];
  contentdata: any;
  item!: FormControl;
  someCustomValue = ''
  myFormGroup: any;
  contentsave: any = [];
  code: any;
  contentedit: any;
  notefrom: any;
  constructor(private _sanitizationService: DomSanitizer, public modalCtrl: ModalController,
    public navCtrl: NavController, public alertCtrl: AlertController, private fb: FormBuilder,
    public navParams: NavParams, public loadingCtrl: LoadingController, public service: ServiceService,
    private route: ActivatedRoute, private httpClient: HttpClient,private platform: Platform


  ) { }

  ngOnInit() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      console.log('Phone back button clicked'); // Optional log for debugging
      this.navCtrl.back(); // Navigate back
    });
    this.hide1 = 0;
    this.hide2 = 0;
    this.note2 = 0;
    this.returnhide = 0;
    this.confirmhide = 0;
    this.forwardhide = 0;
    this.returncheck = 0;
    this.searchlist = [];
    this.user_id = localStorage.getItem("empcode");

    this.route.queryParams.subscribe(params => {
      this.noteid = params['note'];
      this.name = params['name'];
      this.attachcount = params['attach'];
      this.notefrom = params['from'];
      this.logname = params['name'];

      console.log('Passed Note ID:', this.noteid);
      console.log('Passed Name:', this.name);
      console.log('Passed Attach:', this.attachcount);
      console.log('Passed From:', this.notefrom);
    });

    console.log("pass firmid :" + this.firm)
    console.log("pass Note :" + this.noteid)


    if (this.notefrom == "Mynote") {
      this.frommynotes();
    }
    else {
      this.frompendingnotes()
    }

  }




  frommynotes() {
    this.service.notedetails1("0", "8", this.user_id, this.noteid).then(data => {
      this.details = data;
      this.noteid = this.details.pwa_det[0].NOTE_ID;
      this.order_id = this.details.pwa_det[0].ORDER_ID;
      this.para_seq = this.details.pwa_det[0].para_seq;
      this.need = this.details.pwa_det[0].need_discuss;
      this.notestatus = this.details.pwa_det[0].STATUS;
      console.log("order:", +this.order_id),
        console.log("para_seq:", +this.para_seq),
        console.log("Note Details is :" + JSON.stringify(this.details));
      this.service.approver_list1("0", "8", this.noteid).then(data => {
        this.approverlist = data;
        this.requestor = this.approverlist.pwa_det1[0].STATUS.split('µ')[6];
        for (let i = 0; i < this.approverlist.pwa_det1.length; i++) {
          if (this.approverlist.pwa_det1[i].STATUS.split('µ')[6] == this.user_id) {
            console.log("If app" + this.approverlist.pwa_det1[i].STATUS.split('µ')[6], this.user_id)
            if (this.approverlist.pwa_det1[i].STATUS.split('µ')[2] == "Replied" || this.approverlist.pwa_det1[i].STATUS.split('µ')[2] == "Recommended" || this.approverlist.pwa_det1[i].STATUS.split('µ')[2] == " Not Recommended") {
              console.log("next If app" + this.approverlist.pwa_det1[i].STATUS.split('µ')[2], this.returncheck)
              this.returncheck = 1;
            }
          }
        }
        console.log("Note requstor is :" + this.requestor, this.user_id);
        //this.createdby=this.details.pwa_det[0].CREATED_BY;
        console.log("Note Approver_list is :" + JSON.stringify(this.approverlist));

        this.service.notecontent1(this.user_id, this.noteid).then(data => {
          this.contentstring = data;

          this.code = this.contentstring.replace('\n', "");
          this.filehtml = this._sanitizationService.bypassSecurityTrustHtml(this.code)

        })
      })
    })
  }

  frompendingnotes() {
    this.service.notedetails1("0", "8", this.user_id, this.noteid).then(data => {
      this.details = data;
      this.noteid = this.details.pwa_det[0].NOTE_ID;
      this.order_id = this.details.pwa_det[0].ORDER_ID;
      this.para_seq = this.details.pwa_det[0].para_seq;
      this.need = this.details.pwa_det[0].need_discuss;
      this.notestatus = this.details.pwa_det[0].STATUS;
      console.log("order:", +this.order_id),
        console.log("para_seq:", +this.para_seq),
        console.log("Note Details is :" + JSON.stringify(this.details));
      this.service.approver_list1("0", "8", this.noteid).then(data => {
        this.approverlist = data;
        this.requestor = this.approverlist.pwa_det1[0].STATUS.split('µ')[6];
        for (let i = 0; i < this.approverlist.pwa_det1.length; i++) {
          if (this.approverlist.pwa_det1[i].STATUS.split('µ')[6] == this.user_id) {
            console.log("If app" + this.approverlist.pwa_det1[i].STATUS.split('µ')[6], this.user_id)
            if (this.approverlist.pwa_det1[i].STATUS.split('µ')[2] == "Replied" || this.approverlist.pwa_det1[i].STATUS.split('µ')[2] == "Recommended" || this.approverlist.pwa_det1[i].STATUS.split('µ')[2] == " Not Recommended") {
              console.log("next If app" + this.approverlist.pwa_det1[i].STATUS.split('µ')[2], this.returncheck)
              this.returncheck = 1;
            }
          }
        }
        console.log("Note requstor is :" + this.requestor, this.user_id);
        //this.createdby=this.details.pwa_det[0].CREATED_BY;
        console.log("Note Approver_list is :" + JSON.stringify(this.approverlist));

        this.service.notecontent1(this.user_id, this.noteid).then(data => {
          this.contentstring = data;

          this.code = this.contentstring.replace('\n', "");
          this.filehtml = this._sanitizationService.bypassSecurityTrustHtml(this.code)

        })
      })
    })
  }



  ionViewWillLoad() {
    this.item = this.fb.control('');

    this.item.valueChanges.subscribe(newValue => {
      this.someCustomValue = newValue; //This will update the someCustomValue variable
    });

  }

  public keyUpChar(event: any) {
    let newValue = event.target.value;
    let regExp = new RegExp('[a-zA-Z]+$');
    if (!regExp.test(newValue)) {
      event.target.value = newValue.slice(0, -1);
    }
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

      // const url = 'https://uat.mahofin.in/MahoEBWebService/Images/' + filename;     // Group Paperless UAT
      // const url = 'https://gen.mactech.net.in/EBWEBSERVICE/images/' + filename;  // Group Paperless Live
      // const url = 'https://gen.mactech.net.in/MobApp_group_public/images/' + filename;  // Group Paperless Live 2
      const url = 'https://gen.mactech.net.in/GroupPaperlessPublic/images/' + filename;  // Group Paperless Live 3



      // const url = 'https://uatonline.maben.in/EBWEBSERVICE/images/' + filename;  // Group -UAT CGP MABEN 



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



  ///production show content///
  opencontent() {
    if (this.hide1 == 0) {
      this.hide2 = 0;
      this.hide1 = 1;
      console.log("Content data:" + this.contentdata)
    }
    else {
      this.hide1 = 0;

    }
  }

  editcontent() {
    this.hide1 = 2;


  }

  replaceLineBreak(s: string) {
    return s.split('&').join('µ');
  }

  replacePlus(s: string) {
    return s.split('+').join('~');
  }

  // savecontent() {

  //   let content=this.replaceLineBreak(this.testdiv.nativeElement.innerHTML);
  //   let newcont=this.replacePlus(content); //&nbsp;


  //   console.log("Content save inside :="+content);

  //   this.service.note_savecontent(this.user_id, this.noteid,newcont).then(data => {
  //     this.contentsave = data;

  //     if(this.contentsave.pwa_condent[0].STATUS=='Success')
  //     {
  //       this.service.presentAlert("Message","Content Update Successfully..!");
  //       this.hide1 = 1;
  //       this.note_content();
  //     }

  //     console.log('content save the data:' + this.contentsave.pwa_condent[0].STATUS);
  //   });
  // }





  note_workflow() {
    console.log('NoteListPage id:' + this.noteid);
    this.navCtrl.navigateForward('/note-workflow', {
      queryParams: { note: this.noteid }
    });
    // const modal = this.modalCtrl.create(NoteWorkflowPage, { note: this.noteid});
    // modal.present();

  }

  noteReturnTo() {

    this.service.note_return1(this.noteid).then(data => {
      this.return1 = data;
      console.log("Content is :" + JSON.stringify(this.return1))
    })

  }

  noteForwardTo(event: any) {


    if (event.target.value == undefined) {
      this.searchlist = [];
    }
    else {
      if (event.target.value.length > 2) {
        this.service.note_forward1(this.noteid, event.target.value).then(data => {
          this.forwarded = data;
          this.searchlist = this.forwarded.pwa_det1;
          console.log("Content is :" + JSON.stringify(this.return1))
        })
      }

      else {
        this.searchlist = [];
      }
    }



  }


  selectcode(emp_code: any, name: any) {
    this.forwardname = name;
    this.forwardcode = emp_code;
    this.searchname = "";
    this.searchlist = [];

  }

  removename() {
    this.forwardname = "";
  }


  Notebutton(id: any) {
    this.searchlist = [];
    this.searchname = "";
    this.returncode = "";

    switch (id) {
      case 0:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 0;
        this.forwardname = "";

        break;

      case 3:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 0;
        this.forwardname = "";
        break;

      case 4:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 1;

        break;

      case 5:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 1;

        break;

      case 6:
        this.recStatus = id;
        this.returnhide = 1;
        this.forwardhide = 0;
        this.forwardname = "";
        this.noteReturnTo();
        break;

      case 7:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 0;
        this.forwardname = "";
        break;

      case 8:

        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 0;
        this.forwardname = "";
        break;

      case 9:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 0;
        this.forwardname = "";
        break;

      case 11:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 0;
        this.forwardname = "";
        break;
      case 13:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 0;
        this.forwardname = "";
        break;

      case 15:
        this.recStatus = id;
        this.returnhide = 0;
        this.forwardhide = 1;
        break;

    }
    this.confirmhide = 1;

  }


  confirm() {
    if (this.Remarks == "" || this.Remarks == undefined || this.Remarks == null) {
      this.service.presentAlert("Message", "please enter Remark");
    }
    else {

      if (this.requestor == this.user_id || this.returncheck == 1) {
        if (this.Remarks == " " || this.Remarks == undefined || this.Remarks == null) {
          this.service.presentAlert("Message", "please entry Remark");
        }
        else {
          if (this.notestatus == 5) {
            this.service.Note_Approval1("0", "8", this.noteid, this.order_id, '14',
              this.Remarks, this.user_id, this.empdata).then(data => {
                this.status = data;
                console.log("Confirm Status:-" + this.status);


                this.showConfirm(this.status.pwa_det[0].STATUS.split('µ')[1]);


              })
            this.returncheck = 0;
          }
          else if (this.recStatus == 15) {
            this.service.Note_Approval1("0", "8", this.noteid, this.order_id, '15',
              this.Remarks, this.user_id, this.forwardcode).then(data => {
                this.status = data;

                console.log("Confirm Status approval:-" + JSON.stringify(data));

                this.showConfirm(this.status.pwa_det[0].STATUS.split('µ')[1]);
              })

            this.returncheck = 0;
          }

          else {
            this.service.Note_Approval1("0", "8", this.noteid, this.order_id, '8',
              this.Remarks, this.user_id, this.empdata).then(data => {
                this.status = data;
                console.log("Confirm Status:-" + this.status);



                this.showConfirm(this.status.pwa_det[0].STATUS.split('µ')[1]);


              })
            this.returncheck = 0;
          }
        }
      }

      else {
        if (this.returnhide == 1) {
          this.empdata = this.returncode;
          if (this.returncode == "" || this.returncode == "-1") {
            this.service.presentAlert("Message", "Please select Employee to Continue");
          }
          else {
            this.empdata = this.returncode;
            this.confirm2();
          }
        }
        else if (this.forwardhide == 1) {
          this.empdata = this.forwardcode;

          if (this.forwardname == "") {
            this.service.presentAlert("Message", "Please add Employee to Continue");
          }
          else {
            this.empdata = this.forwardcode;
            this.confirm2();
          }
        }
        else {
          this.empdata = "";
          this.confirm2();
        }

      }


    }



  }


  confirm2() {
    if (this.Remarks == "" || this.Remarks == undefined || this.Remarks == null) {
      this.service.presentAlert("Message", "please enter Remark");
    }
    else {
      this.service.Note_Approval1("0", "8", this.noteid, this.order_id, this.recStatus,
        this.Remarks, this.user_id, this.empdata).then(data => {
          this.status = data;
          console.log("Confirm Status:-" + this.status);


          this.showConfirm(this.status.pwa_det[0].STATUS.split('µ')[1]);



        })

    }



  }



  exit() {
    this.navCtrl.navigateForward('/note-home')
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






  viewattachment() {

    if (this.hide2 == 0) {
      this.hide1 = 0;

      this.service.Attachments_list1(this.noteid).then(data => {
        this.attachment = data;
        if (this.attachment.length < 1) {
          // this.service.presentAlert("Message", "No Attachments Available");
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


  goBack() {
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
