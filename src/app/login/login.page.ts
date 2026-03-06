import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; //路由工具
import { ToastController } from '@ionic/angular'; //弹窗
import { StaticListService } from '../database/static-list';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  //定义两个变量
  username = "";
  password = "";


  showPassword: boolean = false;

  //构造函数注入工具
  constructor(private router: Router, private toastCtrl: ToastController, private dbService: StaticListService) { }

  async login() {

    //检查有没有输入账号或者密码
    if (this.username.trim() === "" || this.password.trim() === "") {
      this.presentToast('Please enter username and password', 'warning');
      return;
    }

    //调用服务检查
    const foundUser = this.dbService.checkUser(this.username, this.password);

    if (foundUser) {
      console.log('Login Success:', foundUser);

      localStorage.setItem('currentUser', JSON.stringify(foundUser));

      //跳转到首页
      this.router.navigate(['/tabs/home']);
    }
    else {//密码错误
      this.presentToast('Invalid Username or Password', 'danger');
    }
  }

  async presentToast(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color: color,
      position: 'top'
    });

    await toast.present();
  }
  ngOnInit() {
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
