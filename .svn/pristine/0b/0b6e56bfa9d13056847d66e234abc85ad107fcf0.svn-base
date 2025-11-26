import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
  ) {}  

  private baseUrl = environment.apiUrl;

  analyzerHospitalCount: number = 0;
  nonAnalyzerHospitalCount: number = 0;
  analyzerCount: number = 0;
  nonAnalyzerCount: number = 0;

  non_analyzer_received_count: number = 0;
  non_analyzer_transfer_count: number = 0;

  analyzer_received_count: number = 0;
  analyzer_transfer_count: number = 0;

  non_analyzer_received_dateTime: string = '';
  non_analyzer_transfer_dateTime: string = '';

  analyzer_received_dateTime: string = '';
  analyzer_transfer_dateTime: string = '';

  dicomFileCount: number = 0;

  // receiveTopDataList: any[] = [];
  // transferTopDataList: any[] = [];
  limit: number = 5;

  // showReceivedModal = false;
  // showTransferedModal = false;

  // For Analyzer
  transferReceivedAllAnalyzerList: any[] = [];
  showReceivedSendAllModalAnalyzer = false;

  // For Non Analyzer
  transferReceivedAllNonAnalyzerList: any[] = [];
  showReceivedSendAllModalNonAnalyzer = false;

  ngOnInit(): void {
    this.getAnalyzer_NonAnalyzer_HospitalCount();
    this.getAnalyzer_NonAnalyzer_Count();
    this.get_Dicom_Count();

    this.getNonAnalyzer_Data_Received_Count();
    this.getNonAnalyzer_Data_Transfer_Count();
    this.getNonAnalyzer_Received_DateTime();
    this.getNonAnalyzer_Transfer_DateTime();

    this.getAnalyzer_Data_Receive_Transfer_Count();
    this.getAnalyzer_Received_Transfer_DateTime();
    // this.get_ReceivedDateTimeList();
    // this.get_TransferedDateTimeList();
  }

  // get_ReceivedDateTimeList(): void {

  //   this.http.get(`${this.baseUrl}/Dicom/get-top-one/Received`)
  //   .subscribe({
  //     next: (data: any) => {
        
  //       this.receiveTopDataList = data;
  //       // console.log('Rec:', data);
  //         this.showReceivedModal = true;
  //     }, error: (error) => {
  //         console.error('Error:', error);
  //       }
  //   })
  // }

    closeModal() {
    // this.showReceivedModal = false;
    // this.showTransferedModal = false;

    this.showReceivedSendAllModalAnalyzer = false;
    this.showReceivedSendAllModalNonAnalyzer = false;
  }

  // get_TransferedDateTimeList(): void {
  //   // debugger;
  //   this.http.get(`${this.baseUrl}/Dicom/get-top-one/Transfered`)
  //   .subscribe({
  //     next: (data: any) => {
        
  //       this.transferTopDataList = data;
  //       this.showTransferedModal = true;
  //       // console.log('Trans:', data);
  //     }, error: (error) => {
  //         console.error('Error:', error);
  //       }
  //   })
  // }


  getAnalyzer_NonAnalyzer_HospitalCount(): void {

    this.http.get(`${this.baseUrl}/Dashboard/analyzer/summary-hospital-count/analyzer`)
      .subscribe({
        next: (data: any) => {
          if(data)
            this.analyzerHospitalCount = data.deviceCount;
        }, error: (error) => {
          console.error('Error:', error);
        }
      });

      this.http.get(`${this.baseUrl}/Dashboard/analyzer/summary-hospital-count/non-analyzer`)
      .subscribe({
        next: (data: any) => {
          if(data)
            this.nonAnalyzerHospitalCount = data.deviceCount;
        }, error: (error) => {
          console.error('Error:', error);
        }
      });
  }

  getAnalyzer_NonAnalyzer_Count(): void {

    this.http.get(`${this.baseUrl}/Dashboard/analyzer/summary-device-count/analyzer`)
      .subscribe({
        next: (data: any) => {
          if(data)
            this.analyzerCount = data.deviceCount;
        }, error: (error) => {
          console.error('Error:', error);
        }
      });

      this.http.get(`${this.baseUrl}/Dashboard/analyzer/summary-device-count/non-analyzer`)
      .subscribe({
        next: (data: any) => {
          if(data)
            this.nonAnalyzerCount = data.deviceCount;
        }, error: (error) => {
          console.error('Error:', error);
        }
      });
  }

  get_Dicom_Count() : void {
    this.http.get(`${this.baseUrl}/dicom/get-count`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          this.dicomFileCount = data.dicomFileCount
          // this.non_analyzer_received_count = data.dicomFileCount
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getNonAnalyzer_Data_Received_Count() : void {
    this.http.get(`${this.baseUrl}/dicom/get-data-received-count`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          this.non_analyzer_received_count = data.dataRecCount
          // this.non_analyzer_received_count = data.dicomFileCount get-data-transfer-count
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getNonAnalyzer_Data_Transfer_Count() : void {
    this.http.get(`${this.baseUrl}/dicom/get-data-transfer-count`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          this.non_analyzer_transfer_count = data.dataTrasnCount
          // this.non_analyzer_received_count = data.dicomFileCount get-data-transfer-count
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getNonAnalyzer_Received_DateTime(): void {
    this.http.get(`${this.baseUrl}/dicom/get-data-received-datetime`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          this.non_analyzer_received_dateTime = data.recDateTime
          // this.non_analyzer_received_count = data.dicomFileCount get-data-transfer-count
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getAnalyzer_Received_Send(rType: string): void {
    this.http.get(`${this.baseUrl}/Dashboard/analyzer/rec-send-list/${rType}`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          this.transferReceivedAllAnalyzerList = data
          this.showReceivedSendAllModalAnalyzer = true;
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getNonAnalyzer_Received_Send(rType: string, rFormat: number): void {
    // debugger;
    this.http.get(`${this.baseUrl}/Dicom/non-analyzer-transaction-summary/${rType}/${rFormat}`)
    .subscribe({
      next: (data: any) => {
        if(data) {
          console.log(data);
          this.transferReceivedAllNonAnalyzerList = data
          this.showReceivedSendAllModalNonAnalyzer = true;
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getAnalyzer_Received_Send_CurrentDay(rType: string): void {
    this.http.get(`${this.baseUrl}/Dashboard/analyzer/rec-send-list-current-day/${rType}`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          this.transferReceivedAllAnalyzerList = data
          this.showReceivedSendAllModalAnalyzer = true;
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getNonAnalyzer_Transfer_DateTime(): void {
    this.http.get(`${this.baseUrl}/dicom/get-data-transfer-datetime`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          this.non_analyzer_transfer_dateTime = data.transferDateTime
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getAnalyzer_Data_Receive_Transfer_Count() : void {
    this.http.get(`${this.baseUrl}/Dashboard/analyzer/data-count`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          const { dataReceived, dataTransfered } = data;
          this.analyzer_received_count = dataReceived;
          this.analyzer_transfer_count = dataTransfered;
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

  getAnalyzer_Received_Transfer_DateTime(): void {
    this.http.get(`${this.baseUrl}/Dashboard/analyzer/rec-tran-datetime`)
    .subscribe({
      next: ( data: any) => {
        if(data) {
          const { received_DataTime, transfered_DataTime } = data
          this.analyzer_received_dateTime = received_DataTime;
          this.analyzer_transfer_dateTime = transfered_DataTime
          // this.non_analyzer_received_count = data.dicomFileCount get-data-transfer-count
        }
      }, error: (error) => {
        console.error(error)
      }
    });
  }

}
