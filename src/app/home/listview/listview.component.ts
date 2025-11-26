import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { MenuService } from 'src/app/services/menu.service';
import { Router } from '@angular/router';
import { UserPermissionService } from 'src/app/services/user-permission.service';
// declare var $: any;
declare var bootstrap: any;

@Component({
  selector: 'app-listview',
  templateUrl: './listview.component.html',
  styleUrls: ['./listview.component.css']
})
export class ListviewComponent {
  menuId!: number;

  constructor(
    private menuService: MenuService,
    private permissionService: UserPermissionService,
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router,
  ) { }

  private baseUrl = environment.apiUrl;

  sessionDtl = JSON.parse(sessionStorage.getItem('AppSession') || '[]');

  userType: string = this.sessionDtl.userTypeName;

  // userTypeSelected: string = '';

  // Create Method in the service later
  getCurrentMenu(): void {
    debugger;
    const currentRoute =  this.router.url.replace('/home/', '')
    this.menuId = this.menuService.getCurrentMenuId(currentRoute);
  }

  

  canEdit(): boolean {
    
    return this.permissionService.canEdit(this.menuId);
  }

  canDelete(): boolean {
    return this.permissionService.canDelete(this.menuId);
  }

  canView(): boolean {
    // console.log(this.permissionService.canEdit(this.menuId))
    return this.permissionService.canView(this.menuId);
  }
  

  ngOnInit(): void {
    debugger;
    this.getCurrentMenu();

    this.loadAllUserList();
    this.loadUserType();
    // console.log(this.sessionDtl);
  }

  users: any[] = [
  ]

  userTypes: any[] = []

  userField: any = {
    userId: '0',
    userTypeId: '0',
    userName: '',
    userPassword: '',
    userConfPassword: '',
    name: '',
    contactNo: '',
    emailId: '',
    address: ''
  };

  resetFields(): void {
    this.userField = {
      userId: '0',
      userTypeId: '0',
      userName: '',
      userPassword: '',
      userConfPassword: '',
      name: '',
      contactNo: '',
      emailId: '',
      address: ''
    };

  }

  editUserField: any = {};

  filteredList: any[] = []

  limit = 10;

  updateFilter(event: Event) {
    const val = (event.target as HTMLInputElement).value.toLowerCase();
    // simple global filter: checks all values
    this.filteredList = this.users.filter(row =>
      Object.values(row)
        .join(' ')
        .toLowerCase()
        .includes(val)
    );
  }

  loadAllUserList(): void {
    // debugger;
    this.http.get(`${this.baseUrl}/User/get-user-list/${this.userType}/0`)
      .subscribe({
        next: (res: any) => {
          this.users = res;
          this.filteredList = [...res]
        },
        error: (error: any) => {
          console.error('Error:', error);
        }
      })
  }

  loadUserType(): void {

    this.http.get(`${this.baseUrl}/User/get-user-type`)
      .subscribe({
        next: (res: any) => {
          this.userTypes = res;
        },
        error: (error: any) => {
          console.error('Error:', error);
        }
      })
  }

  handleOnRowEditClick(id: number): void {
    // console.log('Row Id click, id: ', id);
    this.editUserField = { ...this.users.find(u => u.userId === id), rowId: id };
    // console.log('Row Id click, id: ', this.editUserField);
  }

  handleOnSubmit(): void {
    if (!this.userField.name || !this.userField.userName || !this.userField.userPassword) {
      this.toastr.warning('Enter all fields');
      return;
    }

    this.http.post(`${this.baseUrl}/User/Register-User`, this.userField)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            this.loadAllUserList();
            this.resetFields();
          }
        },
        error: (error) => {
          if (error.status >= 400) {
            this.toastr.error('Something went wrong!');
            console.error(error.error?.status, error.error?.message);
          }
        }
      });
  }

  hanldeOnUpdate(): void {
    if (this.userType === 'User') {
      this.toastr.warning('Only admin & super Admin can perform this action');
      return;
    }

    const payload = this.editUserField;
    const adminType = this.userType;
    console.log(adminType);
    this.http.put(`${this.baseUrl}/User/update-user-Detail/${adminType}/${this.editUserField.rowId}`, payload).subscribe({
      next: (response: any) => {
        console.log(response);
        if (response.status == 'Success') {
          this.toastr.success(response.message);
          this.loadAllUserList();
          const modalEl = document.getElementById('exampleModal');
          if (modalEl) {
            const modalInstance = bootstrap.Modal.getInstance(modalEl);
            if (modalInstance) {
              modalInstance.hide();
            }
          }
        } else if (response.status == 'Failed')
          this.toastr.warning(response.message);
      },
      error: (error) => {
        this.toastr.error('Failed to Update.');
        console.error('Error:', error.error.message);
      }
    });
  }

  handleOnRowDelete(id: number): void {
    if (this.userType === 'User') {
      this.toastr.warning('Only admin & super Admin can perform this action');
      return;
    }

    const confirmed = window.confirm(`Are you sure you want to delete?`);

    if (confirmed) {
      this.http.delete(`${this.baseUrl}/User/delete-user/${id}`)
        .subscribe({
          next: (res: any) => {
            if (res.status == "Success") {
              this.toastr.success(res.message);
              this.loadAllUserList();
            } else {
              this.toastr.warning(res.message);
            }
          },
          error: (error: any) => {
            if (error.status >= 400) {
              this.toastr.warning("Error!");
              console.error(error.error);
            }
          }
        })
    }
  }
}
