import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
declare var $: any;
declare var bootstrap: any;

@Component({
  selector: 'app-analyzerlistview',
  templateUrl: './analyzerlistview.component.html',
  styleUrls: ['./analyzerlistview.component.css']
})
export class AnalyzerlistviewComponent {

  analyzers: any[] = [];
  validateBorder: boolean = true;
  // submitButton: boolean = true;

  analyzer: any = {
    analyzerID: '',
    analyzerName: '',
    communicationPath: '',
    storagePath: '',
    errorPath: '',
    protocol: '',
    department: '',
    barcode: ''
  }

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
  ) { };

  private baseUrl: string = environment.apiUrl;

  loadAnalyzerView() : void {
    this.http.get(`${this.baseUrl}/Analyzer/GetAnalyzerList?id=0`).subscribe((res: any) => {
      //console.log(res);
      if (res.length > 0) {
        // debugger;
        this.analyzers = res;
      }

      setTimeout(() => {
        $('#tabela').DataTable();
      }, 0);
    }, error => {
      if (error.status == 401) {
        // this.toastr.warning(error.error);
        console.error(error.error);
      }
    });
  }

  ngOnInit(): void {
    this.loadAnalyzerView();
  }

  getAnalyzer(id: number): void {
    //console.log('Analyzer ID edit: ', id)
    this.validateBorder = true;
    this.http.get(`${this.baseUrl}/Analyzer/GetAnalyzerList?id=${id}`).subscribe((res: any) => {
      //console.log(res);

      if (res.length > 0) {
        // debugger;
        this.analyzer = {
          analyzerId: res[0].analyzer_ID,
          analyzerName: res[0].name_of_Analyzer,
          communicationPath: res[0].communication_Path,
          storagePath: res[0].storage_Path,
          errorPath: res[0].error_Path,
          protocol: res[0].protocol,
          department: res[0].department,
          barcode: res[0].barcode,
        }

        //console.log(this.analyzer)
      }
    }, error => {
      if (error.status == 401) {
        // this.toastr.warning(error.error);
        console.error(error.error);
      }
    })
  };

  validateAnalyzer(name: string): void {

    this.http.get(`${this.baseUrl}/Analyzer/ValidateAnalyzerExists?name=${name}`).subscribe((res: any) => {

      console.log(res);
      // debugger;
      if (res.success = true) {
        if (res.existId == '1') {
          this.validateBorder = false;
          this.toastr.warning('Record Exits');
          return;
        }
      }
      this.validateBorder = true;
    });
  };

  updateAnalyzer() : void {
    // console.log(this.analyzer);
    if(this.validateBorder == false)
    {
      this.toastr.warning('Verify inputs before submitting!')
      return;
    }
    const payload = {
      analyzer_ID: this.analyzer.analyzerId,
      name_of_Analyzer: this.analyzer.analyzerName,
      communication_Path: this.analyzer.communicationPath,
      storage_Path: this.analyzer.storagePath,
      error_Path: this.analyzer.errorPath,
      protocol: this.analyzer.protocol,
      department: this.analyzer.department,
      barcode: this.analyzer.barcode
    };

    // debugger;
    this.http.post(`${this.baseUrl}/Analyzer/UpdateAnalyzer`, payload).subscribe((res: any) => {
      //debugger;
      if (res[0].status == 'Updated')
      {
        this.toastr.success('Data updated.');
        this.loadAnalyzerView();
        const modalEl = document.getElementById('AnalyzerFormModal');
        if (modalEl) {
          const modalInstance = bootstrap.Modal.getInstance(modalEl);
          if (modalInstance) {
            modalInstance.hide();
          }
        }
      }
      else {
        this.toastr.error('Data not updated, try again!'); 
        console.error(res[0].errorMsg);
      }
    }, error => {
      if (error.status) {
        // this.toastr.warning(error.error);
        console.error(error.error);
      }
    });
  };

  deleteAnalyzer(id: number) : void {
    //console.log('Delete Click', id);

    const confirmed = window.confirm(`Are you sure you want to delete?`);

    if(confirmed) {
      this.http.delete(`${this.baseUrl}/Analyzer/DeleteAnalyzer?id=${id}`).subscribe((res: any) => {

        if(res.status == 'Success') {
          this.toastr.success("Row Deleted!");
          this.loadAnalyzerView();
        }
        else
          this.toastr.error("Failed, try again!")
      }, error => {
        if (error.status) {
          this.toastr.warning("Failed!");
          console.error(error.error);
        }
      });
    }
  };
}
