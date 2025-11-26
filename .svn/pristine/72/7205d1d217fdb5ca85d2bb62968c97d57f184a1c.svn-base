import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-menu-manager',
  templateUrl: './menu-manager.component.html',
  styleUrls: ['./menu-manager.component.css']
})
export class MenuManagerComponent implements OnInit {

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router
  ) { }

  menuList: any[] = [];
  apiUrl = environment.apiUrl;
  userType: any[] = [];

  ngOnInit(): void {
    this.loadUserType();
  }

  loadAppMenu(): void {
    this.http.get(`${this.apiUrl}/Menu`)
      .subscribe({
        next: (data: any) => {
          if (data.length > 0) {
            this.menuList = data.map((item: any) => {
              // debugger;
              const roles = item.roleAccess
                ? item.roleAccess.split(',').map((typeId: string) => +typeId.trim()) : [];
              // console.log(roles);

              return {
                menuId: item.menuId,
                menuName: item.menuName,
                routePath: item.routePath,
                orderNo: item.orderNo,
                isActive: item.isActive,
                isVisible: item.isVisible,
                // roleAccess: item.roleAccess,
                selectedRoleId: this.userType.filter(t => roles.includes(t.typeId)),
                isEditing: false,
              }
            });

            // console.log('Menu List View', this.menuList);
          }
        }, error: error => {
          console.error(error);
        }
      })
  }

  loadUserType(): void {
    this.http.get(`${this.apiUrl}/User/get-user-type`)
      .subscribe({
        next: (res: any) => {
          this.userType = res;
          console.log(this.userType);
          this.loadAppMenu();
        },
        error: (error: any) => {
          console.error('Error:', error);
        }
      })
  }

  editRow(selectedRow: any) {
    // Turn off editing for all rows first
    this.menuList.forEach((row: { isEditing: boolean; _original: any; }) => {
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
    // console.log(this.menuList);
    // console.log(row);
    const { menuId, menuName, selectedRoleId, isActive } = row;
    const payload = {
      menuId,
      menuName,
      roleAccess: selectedRoleId.map((r: { typeId: any; }) => r.typeId).join(','),
      isActive
    }

    // console.log(payload);

    this.http.post(`${this.apiUrl}/Menu/user-role-modify`, payload)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            row.isEditing = false;
            delete row._original;
          }
        }, error: (error: any) => {
          console.error(error);
          this.toastr.error('something went wrong!')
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

  navigatePermsission(): void {
    this.router.navigate([`/home/manage-menu-permission`]);
  }

}
