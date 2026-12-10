---
sidebar_position: 1
---
# 如何去搭建一个网站

### 需要学习东西

参考[清华大学自动化寒假训练项目](https://www.thuasta.cn/#/blog/40)

- Linux、Docker、Git

- Html&CSS、JavaScript、Python


- 前端、CSS进阶  

- 后端、React进阶、cookie与session

### 个人实战

参考[新手建站、搭建个人博客指南](https://zhuanlan.zhihu.com/p/361423810?utm_id=0)

- ##### 首先安装WSL，部署在Windows的子系统中

在Windows功能中打开“适用与Linux的Windows子系统”

<img src="website.assets/image-20230325152955187.png" style="zoom:43%;"/>

- ##### 安装系统：Ubuntu18.04.5 LTS

直接在微软商店里面搜索下载就行

<img src="website.assets/image-20230325153725198.png" style="zoom:43%;"/>

打开软件输入用户名和密码安装即可

- ##### 安装宝塔进行Linux系统管理（[自己安装也可以需要安装MySQL & Apach (Nginx) & PHP及依赖](https://zhuanlan.zhihu.com/p/270230445)）

了解一个概念叫做LAMP，所谓LAMP的意思是Linux, Apache HTTP 服务器, MySQL数据库和PHP语言

采用宝塔界面可以统一进行管理

1. 安装命令

   ```
   wget -O install.sh http://download.bt.cn/install/install-ubuntu_6.0.sh && sudo bash install.sh
   ```

   安装成功后会显示外网以及内网的访问ip地址和端口、并显示用户名和密码

   <img src="website.assets/image-20230325192814057.png" style="zoom:43%;"/>

2. 在电脑中直接访问对应的地址并登录
   没有特殊需求，选择推荐的第一个安装LNMP，即nginx，mysql，php及依赖

3. 安装wordpress

4. 登录wordpress并设置插件权限

5. 安装成功，可以通过ip地址来进行访问了

- ##### 自己安装

1. [替换ubuntu默认的安装源](https://blog.csdn.net/qq_35451572/article/details/79516563)

   `sudo vim /etc/apt/sources.list`

   `:.,$d`  #清空文本

   粘贴镜像阿里源

   ```tex
   deb http://mirrors.aliyun.com/ubuntu/ bionic main restricted universe multiversedeb-src http://mirrors.aliyun.com/ubuntu/ bionic main restricted universe multiverse
   
   deb http://mirrors.aliyun.com/ubuntu/ bionic-security main restricted universe multiverse
   deb-src http://mirrors.aliyun.com/ubuntu/ bionic-security main restricted universe multiverse
   
   deb http://mirrors.aliyun.com/ubuntu/ bionic-updates main restricted universe multiverse
   deb-src http://mirrors.aliyun.com/ubuntu/ bionic-updates main restricted universe multiverse
   
   deb http://mirrors.aliyun.com/ubuntu/ bionic-proposed main restricted universe multiverse
   deb-src http://mirrors.aliyun.com/ubuntu/ bionic-proposed main restricted universe multiverse
   
   deb http://mirrors.aliyun.com/ubuntu/ bionic-backports main restricted universe multiverse
   deb-src http://mirrors.aliyun.com/ubuntu/ bionic-backports main restricted universe multiverse
   ```

   更新apt

   `sudo apt-get update`

2. 安装apache
   `sudo apt install apache2`

3. 安装mysql
   `sudo apt install mysql-server`

4. 启动mysql

   `sudo mysql`

   发现报错，[解决办法](https://zhuanlan.zhihu.com/p/369898656)

   `sudo mkdir -p /var/run/mysqld`

   `sudo chown mysql /var/run/mysqld/`

   `sudo service mysql restart`

5. 修改mysql密码

   启动mysql

   `mysql -u root -p`

   替换password为你要设置的密码 

   `ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'password';`

   `FLUSH PRIVILEGES;`

   `exit；`

6. 创建数据库

   `mysql -u root -p`

   `CREATE DATABASE wordpress;`

   `create user 'user'@"localhost" IDENTIFIED BY 'Password';`

   授权

   `grant all on wordpress.* to "user"@"localhost" with grant option;`

   使配置生效。

   `flush privileges;`

   退出MySQL。

   `exit;`

7. 安装php和php的依赖

   ```shell
   sudo apt install php libapache2-mod-php php-mysql
   sudo apt install php-curl php-gd php-xml php-mbstring  php-xmlrpc php-zip php-soap php-intl
   ```

8. 安装一下WordPress

   ```shell
   curl -O https://wordpress.org/latest.tar.gz
   tar xzvf latest.tar.gz
   sudo mv wordpress/* /var/www/html/
   ```

   赋予html文件夹权限

   ```shell
   sudo chmod -R 777 /var/www/html/
   sudo mv /var/www/html/index.html /var/www/html/index~.html
   sudo service apache2 restart
   ```

   大工告成，我们只需要进入自己的域名就好。注意，这个时候会弹出让你输入数据库用户名和密码，数据库名称是：wordpress，密码是：Password（如果你刚刚改动了，就用刚刚改动的密码），其余两项不用管，这样子点击安装WordPress就可以成功使用了。

9. wordpress跳过ftp（安装插件时出现的问题）

   在wordpress目录下的 wp-config.php文件中加入如下几行：

   ```tex
   //取消安装主题时对ftp的验证
   define("FS_METHOD","direct");
   define("FS_CHMOD_DIR",0777);
   define("FS_CHMOD_FILE",0777);
   ```

10. 安装各种主题和插件，愉快的使用！😁

    ##### 

- ##### 设置自启动脚本

##### 学习vim的使用

###### 1.命令模式

i 切换到输入模式，左下角出现–insert–
x 删除当前光标所在处字符

###### 2.输入模式

删除、换行、上下移动翻页、退格、输入等和平时输入一样。
esc 退出输入模式

###### 3.底线命令模式

点击esc后，输入
:wq 退出程序并保存文件
:w 保存文件
:q 退出程序

##### 在ubuntu18.04中创建启动脚本

```shell
sudo vim /etc/init.wsl
```

在文本中添加

```
#! /bin/sh
service mysql start
service apache2 start
```

赋予文件执行权限

`sudo chmod +x /etc/init.wsl`

##### [在Windows从cmd中启动wsl](https://juejin.cn/post/6847902218226499598)

```
wsl -d Ubuntu-18.04 -u root /etc/init.wsl
```

访问

浏览器输入

```
localhost
```

登陆用户管理

```
localhost/wp-admin
```

管理员账号 will.zmax@outlook.com

密码：Zxm092099.

关闭wsl  

```
wsl -t Ubuntu-18.04
```



.启动mysql时,输出No directory, logging in with HOME=/
这个是由于mysql日志输出的目录没有权限导致的,使用命令即可解决:

```
# 停止mysql服务

sudo service mysql stop

# 修改权限

sudo usermod -d /var/lib/mysql/ mysql

# 重启mysql服务

sudo service mysql start
```
