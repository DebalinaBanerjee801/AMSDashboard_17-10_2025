import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { SessionTimeoutService } from '../services/session-timeout.service';
import { UserPermissionService } from '../services/user-permission.service';
import { MenuService, MenuViewModel } from 'src/app/services/menu.service';

declare var $: any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent {
  // menus: MenuViewModel[] = [];

  constructor(
    private menuService: MenuService,
    private sessionTimeoutService: SessionTimeoutService,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService,
    private permissionSevice: UserPermissionService,
  ) { }

  captch_input: any = null;
  code: any = null;
  resultCode: any = null;
  checkCaptchaValue: boolean = false;
  status: string = '';
  showSignUpBtn = true;

  loginObj = {
    userName: "",
    userPassword: "",
  };

  userRegField: any = {
    userId: '0',
    userTypeId: '0',
    userName: '',
    userPassword: '',
    userConfPassword: '',
    name: '',
    contactNo: '',
    emailId: '',
    address: ''
  }

  resetFields(): void {
    this.userRegField = {
      userId: '0',
      userTypeId: '0',
      userName: '',
      userPassword: '',
      userConfPassword: '',
      name: '',
      contactNo: '',
      emailId: '',
      address: ''
    }
  }

  private baseUrl = environment.apiUrl;

  @Input('config') config: any = {
    type: 1,
    length: 4,
    cssClass: 'custom',
    back: {
      stroke: '#2F9688',
      solid: '#f2efd2',
    },
    font: {
      color: '#000000',
      size: '35px',
    },
  };

  nextLogin(container: HTMLElement) {
    container.classList.add('s--signup');
    container.classList.remove('s--signin');

    this.showSignUpBtn = false;
  }

  prevLogin(container: HTMLElement) {
    container.classList.add('s--signin');
    container.classList.remove('s--signup');

    this.showSignUpBtn = true;
  }

  createCaptcha() {
    switch (this.config.type) {
      case 1:
        let char =
          Math.random().toString(24).substring(2, this.config.length) +
          Math.random().toString(24).substring(2, 4);
        this.code = this.resultCode = char.toUpperCase();
        break;
      case 2:
    }

    setTimeout(() => {
      let captcahCanvas: any = document.getElementById('captcahCanvas');
      var ctx = captcahCanvas.getContext('2d');
      ctx.fillStyle = this.config.back.solid;
      ctx.fillRect(0, 0, captcahCanvas.width, captcahCanvas.height);

      ctx.beginPath();

      captcahCanvas.style.letterSpacing = 15 + 'px';
      ctx.font = this.config.font.size + ' ' + this.config.font.family;
      ctx.fillStyle = this.config.font.color;
      // ctx.textBaseline = 'right';
      ctx.fillText(this.code, 40, 50);
      if (this.config.back.stroke) {
        ctx.strokeStyle = this.config.back.stroke;
        for (var i = 0; i < 150; i++) {
          ctx.moveTo(Math.random() * 300, Math.random() * 300);
          ctx.lineTo(Math.random() * 300, Math.random() * 300);
        }
        ctx.stroke();
      }

    }, 100);
  }

  reloadCaptcha(): void {
    this.createCaptcha();
  }

  ngOnInit(): void {
    this.createCaptcha();
  }

  Login() {
    if (this.loginObj.userName == '' || this.loginObj.userName == undefined) {

      this.toastr.warning('Please Enter User Name!');
      return;
    }
    if (this.loginObj.userPassword == '' || this.loginObj.userPassword == undefined) {
      this.toastr.warning('Please Enter Password!');
      return;
    }

    if (this.captch_input !== this.resultCode) {
      this.toastr.warning('Captcha Code Does Not Match!');
      this.reloadCaptcha();
      return;
    }

    this.http.post(`${this.baseUrl}/User/GetUserList`, this.loginObj).subscribe((res: any) => {
      const data = res[0];
      // debugger;
      if (data.status == "Success") {
        sessionStorage.setItem("AppSession", JSON.stringify(data));
        // console.log('user details', data);
        this.loadMenuFromDb();
        this.permissionSevice.loadPermissions(data.userTypeId, data.userId);
        this.sessionTimeoutService.startWatching();
        // debugger;
        // Decide Navigation for User Specific
        // if(data.userTypeName === 'SuperAdmin') {
        //   this.router.navigate(['/home']);
        // } else if (data.userTypeName === 'Admin') {
        //   this.router.navigate(['/home']);
        // } else if (data.userTypeName === 'User') {
        //   this.router.navigate(['/home']);
        // } else if (data.userTypeName === 'Staff') {
        //   this.router.navigate(['/home/manage-grievance']);
        // } else if (data.userTypeName === 'Zone Head') {
        //   this.router.navigate(['/home/assign-grievance-members']);
        // } else if (data.userTypeName === 'Zone Member') {
        //   this.router.navigate(['/home/grievance/assigned-list']);
        // }
        this.router.navigate(['/home']);

        this.toastr.success('Login Successful..');
        
      } else {
        this.toastr.warning('Wrong Credentials! UnSuccessful Login..');
      }

    }, error => {
      if (error.status == 401) {
        this.toastr.warning(error.error);
      }
    })
  }

  checkPasswords(): void {

    if(this.userRegField.userPassword !== this.userRegField.userConfPassword) {
      this.toastr.warning('Password miss match.');
    }
  }

  handleOnSignUp(): void {

    // console.log(this.userRegField);
    if (!this.userRegField.name || !this.userRegField.userName || !this.userRegField.userPassword
      || !this.userRegField.userConfPassword) {
      this.toastr.warning('Enter all fields');
      return;
    }

    if(this.userRegField.userPassword !== this.userRegField.userConfPassword) {
      this.toastr.warning('Miss match in password. Please check!');
      return;
    }

    this.http.post(`${this.baseUrl}/User/Register-User`, this.userRegField)
      .subscribe({
        next: (res: any) => {
          if (res.status == 'Success') {
            this.toastr.success(res.message);
            this.resetFields();

            const container = document.querySelector<HTMLInputElement>('.cont');
            if (container) {
              this.prevLogin(container);
            }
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

   loadMenuFromDb(): void {
    //debugger;
    
    this.menuService.getMenus().subscribe({
        next: (menus) => {
          // this.menus = data.sort((a, b) => a.orderNo - b.orderNo)
          // -------- Store globally in service --------
          this.menuService.setMenuList(menus);
        },
        error: error => {
          console.warn(error);
          this.toastr.success('something went wrong..');
        }
      });
  }

}
