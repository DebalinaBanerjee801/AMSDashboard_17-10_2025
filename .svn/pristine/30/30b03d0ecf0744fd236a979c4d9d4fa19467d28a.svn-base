import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-menu-permission',
  templateUrl: './menu-permission.component.html',
  styleUrls: ['./menu-permission.component.css']
})
export class MenuPermissionComponent implements OnInit {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.loadUser();
    this.loadPermssionList();
  }

  private session = sessionStorage.getItem("AppSession");
  

  users: any[] = [];
  userSelect: any = [];
  apiUrl = environment.apiUrl;


  menuPermissionList: any[] = [];
  limit = 10;

  loadUser(): void {
    this.http.get(`${this.apiUrl}/User/GetUserListParam/User/0`).subscribe((data: any) => {
      if (data.length > 0) {

        this.users = data;
        // console.log(this.users);
      }
    }, error => {
      if (error.status >= 400) {
        console.error(error.error);
      }
    });
  }

  loadPermssionList(): void {
    //debugger;

    const userId = this.userSelect.userId || '0';
    // console.log(userId);
    this.http.get(`${this.apiUrl}/Menu/user-permission-view/${userId}`)
      .subscribe({
        next: (data: any) => {
          // console.log(data);
          if (data.length > 0) {
            this.menuPermissionList = data
            // this.toastr.success('List is loaded...');
          }
        }, error: (error: any) => {
          console.error(error);
          this.toastr.error('Something went wrong!');
        }
      });
  }

  generateList(): void {
    this.loadPermssionList();
  }

  navigateBack(): void {
    this.router.navigate(['home/manage-menu'])
  }

  hanldeOnSubmit(): void {
    const confirmed = window.confirm('Are you sure you want to Update Permissions?');

    if (!confirmed)
      return;

    let userIdCurrent = '';
    if(this.session){
      userIdCurrent = JSON.parse(this.session).userId;
    }
    const payload = this.menuPermissionList.map(item => ({
      userId: item.userId,
      userTypeId: item.userTypeId,
      menuId: item.menuId,
      canView: item.canView,
      canEdit: item.canEdit,
      canDelete: item.canDelete,
      createdBy: userIdCurrent,
    }))
    
    console.log(payload);

    this.http.post(`${this.apiUrl}/Menu/user-permission-modify`, payload)
    .subscribe({
      next: (resp: any) => {
        // console.log(resp);
        if(resp.status === 'Success'){
          this.toastr.success(resp.message);
        }
      }, error: error => {
        this.toastr.error('Someting went wrong!');
        console.error(error);
      }
    })

  }

}
