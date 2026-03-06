import { Injectable } from '@angular/core';
import { tick } from '@angular/core/testing';

@Injectable({
  providedIn: 'root',
})

export class StaticListService {

  //定义的假数据
  private users = [
    { id: 1, username: 'admin', email: 'admin@gmail.com', password: '123', name: 'Haaroo Admin' },
    { id: 2, username: 'user', email: 'chongcunyip@gmail.com', password: '123', name: 'Normal User' }
  ];

  constructor() { }

  checkUser(username: string, password: string) {
    return this.users.find(u => u.username && u.password === password);
  }
  //检查看账号存不存在
  checkEmailExists(email: string): boolean {
    return this.users.some(u => u.email === email);
  }


  updatePasswordByEmail(email: string, newPassword: string): boolean {
    //找到用户的位置
    const userIndex = this.users.findIndex(u => u.email === email);

    if (userIndex !== -1) {
      //覆盖旧密码
      this.users[userIndex].password = newPassword;
      console.log(`Password for ${email} has been updated to: ${newPassword}`);
      return true;//修改成功
    }
    return false; //没找到用户
  }

  registerUser(newUser: any): boolean {

    //检查邮箱或者账户是不是有人注册过
    const isEXist = this.users.some(
      u => u.username || u.email === newUser.email
    )


    if (isEXist) {
      return false;
    }

    //生成一个新的ID
    const newId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;

    this.users.push({
      id: newId,
      username: newUser.username,
      email: newUser.email,
      password: newUser.password,
      name: newUser.name
    });

    console.log('User registered successfully!', this.users);
    return true; //注册成功
  }

}


