

import { HttpClient, HttpHeaders,HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AlertController, LoadingController, NavController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  // apiUrl1: string = 'https://mac.mactech.net.in/MobApp_group_public/ESSWebService.asmx/';     //  Group -UAT
    // apiUrl1: string = 'https://gen.mactech.net.in/MobApp_group_public/ESSWebService.asmx/';     //  Group -LIVE
    apiUrl1: string = 'https://gen.mactech.net.in/GroupPaperlessPublic/ESSWebService.asmx/';     //  Group -LIVE


  // apiUrl1: string = 'https://mac.mactech.net.in/EBWEBSERVICE/ESSWebService.asmx/';     //  Group -UAT
  // apiUrl1: string = 'https://gen.mactech.net.in/EBWEBSERVICE/ESSWebService.asmx/';  //  Group - production



  
  

  options: { headers: HttpHeaders };

  constructor(public alertCtrl: AlertController, public navCtrl: NavController, private http: HttpClient, private loadingCtrl: LoadingController) {
    // Example options, update as needed
    this.options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded'
      })
    };
  }


  keyCheckNumber(event: any) {
    let newValue = event.target.value;
    let regExp = new RegExp('^[0-9]+$');
    if (!regExp.test(newValue)) {
      event.target.value = newValue.slice(0, -1);
    }
  }

  async presentAlert(title: any, msg: any) {
    let alert = this.alertCtrl.create({
      header: title,
      message: msg,
      cssClass: 'alertCustomCss',
      backdropDismiss: false,
      buttons: ['OK']
    });
    (await alert).present();
  }

  async presentLoader(message: string) {
    const loader = await this.loadingCtrl.create({
      message: message,
      spinner: 'lines', // Optional: Customize spinner style
      backdropDismiss: false,
    });
    await loader.present();
    return loader;
  }

  // async Version_check(test: string) {
  //   let loading = await this.loadingCtrl.create({
  //     spinner:'bubbles',
  //     backdropDismiss:false,
  //   });

  //   try {
  //     loading.present();
  //     let params = new HttpParams().set('Version', test); // Declare and initialize params
  //     // Rest of your code
  
  //     // Example API request
  //     const response = await this.http.get(apiUrl4 + 'Versioncheck', { params }).toPromise();
  //     // Process the response if needed
  
  //     return response;
  //   } catch (error) {
  //     // Handle errors if needed
  //     await this.presentAlert1("ERORR",error.error);
  //   } finally {
  //     if (loading) {
  //       loading.dismiss();
  //     }
  //   }
  
  //   return null; // Default return statement
  // }
  Version_check(test: string): Promise<any> {
    const params = new HttpParams().set('Version', test);
  
    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Checking version...');
  
      this.http.get(`${this.apiUrl1}VersionCheck`, { params, ...this.options })
        .subscribe({  
          next: (response: any) => {
            loader.dismiss(); 
            resolve(response);
          },
          error: (err: any) => {
            loader.dismiss(); // dismiss loader on error
            reject(err);
          }
        });
    });
  }

  session_Login(empcode: string): Promise<any> {
    const params = new HttpParams().set('Emp_code', empcode);
  
    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Creating session...');
  
      this.http.get(`${this.apiUrl1}sessionlogin`, { params, ...this.options })
        .subscribe({
          next: (response: any) => {
            loader.dismiss(); // dismiss loader on success
            resolve(response);
          },
          error: async (err: any) => {
            loader.dismiss(); // dismiss loader on error
            await this.presentAlert("Error", err.error || "Session creation failed");
            reject(err);
          }
        });
    });
  }

  session_Logout(sessionId: string,userId:string): Promise<any> {
    const params = new HttpParams()
    .set('sessionId', sessionId)
    .set('empCode',userId)
    ;
  
    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Logging out...');
  
      this.http.get(`${this.apiUrl1}checkLogout`, { params, ...this.options })
        .subscribe({
          next: (response: any) => {
            loader.dismiss();
            resolve(response);
          },
          error: async (err: any) => {
            loader.dismiss();
            await this.presentAlert("Error", err.error || "Session logout failed");
            reject(err);
          }
        });
    });
  }
  
  

  logout() {
    // const sessionId = localStorage.getItem("loggedSessionId");
    let sessionId = localStorage.getItem("loggedSessionId")?.trim();
    const userId = localStorage.getItem("empcode")!;

  
    if (sessionId) {
      this.session_Logout(sessionId,userId).then(() => {
        console.log("Session successfully terminated on server.");
      }).catch(err => {
        console.log("Error terminating session:", err);
      });
    }
  
    localStorage.setItem("loginStatus", "0");
    localStorage.removeItem("loggedSessionId");
    localStorage.removeItem("empcode");
    localStorage.removeItem("username");
    localStorage.removeItem("userdept");
    localStorage.removeItem("logdata");
  
    this.navCtrl.navigateForward('/login');
  }
  

  localStorageClear() {
    localStorage.setItem("loginStatus", "0");
    localStorage.removeItem("empcode");
    localStorage.removeItem("username");
    localStorage.removeItem("userdept");
    localStorage.removeItem("logdata");
  }

  EmpLogin(empCode: string, password: string): Promise<any> {
    const body = new HttpParams()
      .set('uname', empCode)
      .set('pwd', password);
  
    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Logging in...');
      this.http.post(`${this.apiUrl1}checkLoginCredentials`, body.toString(), {
        headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' })
      })
      .subscribe({
        next: (data1: any) => {
          loader.dismiss();
          resolve(data1);
        },
        error: (err: any) => {
          loader.dismiss();
          reject(err);
        }
      });
    });
  }
  


  // EmpLogin(empCode: string, password: string): Promise<any> {
  //   const myData = `uname=${empCode}&pwd=${password}`; // Constructing the data payload

  //   return new Promise(async (resolve, reject) => {
  //     const loader = await this.presentLoader('Logging in...');
  //     this.http.post(`${this.apiUrl1}checkLoginCredentials`, myData, this.options)
  //       .subscribe({
  //         next: (data1: any) => {
  //           loader.dismiss(); // Dismiss loader on success
  //           resolve(data1);
  //         },
  //         error: (err: any) => {
  //           loader.dismiss(); // Dismiss loader on error
  //           reject(err);
  //         }
  //       });
  //   });
  // }



  GetEmpDetails(empCode: string, password: string): Promise<any> {
    const myData = `uname=${empCode}&pwd=${password}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching employee details...');
      this.http.post(`${this.apiUrl1}EmpLogin`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss(); // Dismiss loader on success
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss(); // Dismiss loader on error
            reject(err);
          }
        });
    });
  }

  note_search1(empCode: string, datasearch: string): Promise<any> {
    const myData = `datasearch=${datasearch}&UserId=${empCode}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      this.http.post(`${this.apiUrl1}Note_search`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            resolve(data1);
          },
          error: (err: any) => {
            reject(err);
          }
        });
    });
  }


  note_creted1(branch_id: String, firm_id: string, empCode: string,): Promise<any> {
    const myData = `BranchId=${branch_id}&FirmId=${firm_id}&UserId=${empCode}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching employee details...');
      this.http.post(`${this.apiUrl1}Note_created`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }



  Attachments_list1( noteid: string,): Promise<any> {
    const myData = `noteid=${noteid}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching Attachment List...');
      this.http.post(`${this.apiUrl1}Note_Attachments`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }



  noteList1(branch_id: String, firm_id: string, empCode: string,): Promise<any> {
    const myData = `BranchId=${branch_id}&FirmId=${firm_id}&UserId=${empCode}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching Note List...');
      this.http.post(`${this.apiUrl1}Note_Notification`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }

  notedetails1(branch_id: String, firm_id: string, empCode: string, noteid: string): Promise<any> {
    const myData = `BranchId=${branch_id}&FirmId=${firm_id}&UserId=${empCode}&noteid=${noteid}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching Note Details...');
      this.http.post(`${this.apiUrl1}Note_Details`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }



  approver_list1(branch_id: String, firm_id: string, noteid: string): Promise<any> {
    const myData = `BranchId=${branch_id}&FirmId=${firm_id}&noteid=${noteid}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching Approver List...');
      this.http.post(`${this.apiUrl1}Note_Approver_List`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }


  notecontent1(empCode: String, noteid: string): Promise<any> {
    const myData = `noteid=${noteid}&BranchId=0&FirmId=8&UserId=${empCode}`;

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching Note Contents...');
      this.http.post(`${this.apiUrl1}Note_Content`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }


  note_return1(noteid: string): Promise<any> {
    const myData = `noteid=${noteid}`;

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Returning...');
      this.http.post(`${this.apiUrl1}Note_Return`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }


  note_forward1(noteid: string, empCode: string): Promise<any> {
    const myData = `noteid=${noteid}&emocode=${empCode}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      this.http.post(`${this.apiUrl1}Note_Forward`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            resolve(data1);
          },
          error: (err: any) => {
            reject(err);
          }
        });
    });
  }



  Note_Approval1(branch_id: String, firm_id: string, noteid: string, orderid: string,
    recStatus: string, Remarks: string, empCode: string, empData: string): Promise<any> {
    const myData = `BranchId=&FirmId=&noteid=${noteid}&orderid=${orderid}&recStatus=${recStatus}&Remarks=${Remarks}&UserId=${empCode}&empdata=${empData}`;

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Approving...');
      this.http.post(`${this.apiUrl1}Note_Approval_Confirm`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }







  note_delete1(noteid: String, UserId: string, Remarks: string): Promise<any> {
    const myData = `noteid=${noteid}&UserId=${UserId}&Remarks=${Remarks}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Deleting...');
      this.http.post(`${this.apiUrl1}Note_cancel`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }


  note_workflow1(noteid: string): Promise<any> {
    const myData = `noteid=${noteid}`; // Constructing the data payload

    return new Promise(async (resolve, reject) => {
      const loader = await this.presentLoader('Fetching Work Flow ....');
      this.http.post(`${this.apiUrl1}Note_workflow`, myData, this.options)
        .subscribe({
          next: (data1: any) => {
            loader.dismiss();
            resolve(data1);
          },
          error: (err: any) => {
            loader.dismiss();
            reject(err);
          }
        });
    });
  }



}


