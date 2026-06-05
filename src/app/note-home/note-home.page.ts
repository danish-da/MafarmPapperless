import { Component, OnInit } from '@angular/core';
import { AlertController, LoadingController, NavController, NavParams, PopoverController, Platform } from '@ionic/angular';
import { ServiceService } from '../service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-note-home',
  templateUrl: './note-home.page.html',
  styleUrls: ['./note-home.page.scss'],
  standalone: false,

})
export class NoteHomePage implements OnInit {

  empCode: any;
  branch_id: any;
  firm_id: any;
  list: any = [];
  search: any;
  terms1: any;
  searchdts: any = [];
  note_notifi: any = [];
  alertList: any = [];
  terms: any = '';
  searchoption: any;
  alllist: any = [];
  alllist1: any = [];
  note_segment: any;
  mafilcount: any;
  otherscount: any;
  Remarks: any;
  noteid: any;
  cancelbutton: any;
  alertcreated: any;
  attachment: any;
  constructor(public navCtrl: NavController, public popoverCtrl: PopoverController, public navParams: NavParams, public alertCtrl: AlertController, public loadingCtrl: LoadingController, public service: ServiceService, private route: ActivatedRoute,
    private platform: Platform,private router: Router
  ) {

    this.empCode = localStorage.getItem("empcode");
    console.log("Emp Code:" + this.empCode);
    this.searchoption = 0;
    this.route.queryParams.subscribe(params => {
      this.mafilcount = params['count'];
      this.otherscount = params['otherscount'];
    });
    this.note_segment = "pendings";
    this.note_others();
  }
  ngOnInit() {


  }

  doRefresh(refresher: any) {
    this.note_others();
    console.log('Begin async operation', refresher);

    setTimeout(() => {
      console.log('Async operation has ended');
      refresher.target.complete(); // Ensure the complete method is on the target
    }, 1000); // Simulate an async operation
  }


  ionViewDidLoad() {
    console.log('ionViewDidLoad NoteHomePage');

  }

  ionViewWillEnter() {
    this.otherscount = localStorage.getItem('otherscount');
    //this.segmentChanged(event);
    this.note_others();
    this.mynote();

  }


  segmentChanged(event: any) {

    if (this.note_segment == "mynotes") {
      this.mynote();
    }

    else {
      this.note_others();
    }


  }


  note_globalsearch(event: any) {
    let datasearch = event.target.value;
    if (this.search == '' || this.search == undefined || this.search == null) {
      this.searchdts = [];
    }
    else {
      if (datasearch.length > 1) {
        this.service.note_search1(this.empCode, datasearch).then(data => {
          this.searchdts = data;
        })
      }

    }

  }


  searchclear() {
    this.searchoption = 0;
    this.search = '';
    this.searchdts = [];
    this.note_segment = "pendings";
  }




  note_others() {

    this.service.note_creted1("0", "8", this.empCode).then(data => {
      this.alllist1 = data;

      console.log("Note List :" + JSON.stringify(this.alllist1));
      if (this.alllist1.pwa_notifi == null || this.alllist1.pwa_notifi == undefined || this.alllist1.pwa_notifi == "") {
        this.otherscount = 0;
        localStorage.setItem("otherscount", this.otherscount);
      }
      else {
        this.otherscount = this.alllist1.pwa_notifi.length;
        localStorage.setItem("otherscount", this.otherscount);
      }

    })

  }

  iconsearch() {
    if (this.searchoption == 0) {
      //this.note_search();
      this.note_segment = "";
      this.searchoption = 1;
    }
    else {
      this.searchoption = 0;
      this.terms = '';
      this.searchdts = [];
      this.note_segment = "pendings";
    }
  }


  pendingnotesother(noteid: any, name: any) {
    console.log('NoteListPage id ' + noteid);

    this.service.Attachments_list1(noteid).then(data => {
      this.attachment = data;
      if (this.attachment.length < 1) {
        this.navCtrl.navigateForward('/note-detail', {
          queryParams: { note: noteid, name: name, attach: 0, from: "pendings" },
          animated: true
        });
      } else {
        this.navCtrl.navigateForward('/note-detail', {
          queryParams: { note: noteid, name: name, attach: this.attachment.length, from: "pendings" },
          animated: true
        });
      }
      console.log("Content is: " + JSON.stringify(this.attachment));
    });
  }


  Note(noteid: any) {
    this.service.Attachments_list1(noteid).then(data => {
      this.attachment = data;

      if (this.attachment.length < 1) {
        this.navCtrl.navigateForward('/note-view', {
          queryParams: { note: noteid, attach: 0 }
        });
      } else {
        this.navCtrl.navigateForward('/note-view', {
          queryParams: { note: noteid, attach: this.attachment.length }
        });
      }

      console.log("Content is: " + JSON.stringify(this.attachment));
    });
  }


  goapp(noteid: any) {
    console.log("Noteeeee:" + noteid)
    // this.navCtrl.push(NoteNotifiPage,{note:noteid});
  }

  createdNote(noteid: any) {
    this.service.Attachments_list1(noteid).then(data => {
      this.attachment = data;

      if (this.attachment.length < 1) {
        this.navCtrl.navigateForward('/note-view', {
          queryParams: { note: noteid, attach: 0, from: "Mynote" }
        });
      } else {
        this.navCtrl.navigateForward('/note-view', {
          queryParams: { note: noteid, attach: this.attachment.length, from: "Mynote", form: "mafil" }
        });
      }

      console.log("Content is: " + JSON.stringify(this.attachment));
    });
  }



  mynote() {
    this.service.noteList1("0", "0", this.empCode).then(data => {
      this.alertList = data;

      console.log(JSON.stringify(this.alertList))
      if (this.alertList.pwa_notifi == null || this.alertList.pwa_notifi == undefined || this.alertList.pwa_notifi == "") {
        //this.service.presentAlert("Message", "No Notes are Available");
      }

    })

  }

  goBack() {
    this.navCtrl.navigateForward('/home');
  }
}
