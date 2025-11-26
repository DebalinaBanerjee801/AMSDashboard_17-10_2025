import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-analyzer-report-view',
  templateUrl: './analyzer-report-view.component.html',
  styleUrls: ['./analyzer-report-view.component.css']
})
export class AnalyzerReportViewComponent {

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService,
  ) { }

  private baseUrl = environment.apiUrl;

  devicetype: string = '';
  reportList: any[] = [];
  filterReportList: any[] = [];
  limit = 10;

  showDevicetype(): void {
    const type = this.route.snapshot.paramMap.get('type') || '';
    const allowed = ['analyzer', 'non-analyzer'];
    if (!type || !allowed.includes(type)) {
      // this.router.navigate(['/not-found']);
      return;
    }
    if (type === 'analyzer')
      this.devicetype = 'Analyzer';
    else
      this.devicetype = 'Non-Analyzer';
  }

  ngOnInit() {
    this.showDevicetype();
    this.loadDeviceReportList();
  }

  loadDeviceReportList(): void {

    this.http.get(`${this.baseUrl}/dashboard/${this.devicetype}/report-list`)
      .subscribe({
        next: (data: any) => {
          console.log(data);
          if (data.length > 0) {
            this.reportList = data;
            this.filterReportList = [...data]
            this.filterReportList.forEach(row => row.isEditing = false)
            // console.log(this.reportList);

          }
        },
        error: (error: any) => {
          if (error.error.status == 'Failed')
            this.toastr.warning(error.error.message);
          console.error('Error:', error);
        }
      })
  }

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filterReportList = this.reportList.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  // -- List Editing Control and function ---
  editRow(selectedRow: any) {
    // Turn off editing for all rows first
    this.filterReportList.forEach((row: { isEditing: boolean; _original: any; }) => {
      if (row !== selectedRow && row.isEditing) {
        row.isEditing = false;
        if (row._original) {
          Object.assign(row, row._original); // rollback changes
          delete row._original;
        }
      }
    });

    // Enable edit mode for the selected row
    selectedRow._original = { ...selectedRow }; // store original values
    selectedRow.isEditing = true;
  }

  updateRow(row: any) {
    const { id, hospitalId, barcode, isChecked, fRemarks } = row;

    const payload = {
      id,
      hospitalId,
      barcode,
      isChecked,
      fRemarks
    };

    this.http.put(`${this.baseUrl}/dashboard/device/report/feedback-update`, payload)
      .subscribe({
        next: (res: any) => {
          console.log(res);
          if (res.status === 'Success') {
            this.toastr.success(res.message || 'Update successful');
            row.isEditing = false;
            delete row._original;
          } else {
            this.toastr.warning(res.message || 'Update failed');
          }
        },
        error: (error: any) => {
          this.toastr.error('Something went wrong!');
          console.error('API error:', error);
        }
      });
  }

  cancelEdit(row: any) {
    if (row._original) {
      Object.assign(row, row._original); // restore original
      delete row._original;
    }
    row.isEditing = false;
  }

  redirectBack(): void {
    this.router.navigate([`/home/dashboard/${this.devicetype.toLowerCase()}`]);
  }
}
