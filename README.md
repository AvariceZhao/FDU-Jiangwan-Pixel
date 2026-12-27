# 复旦大学江湾校区 · 像素地图

[进入江湾校区](https://avaricezhao.github.io/FDU-Jiangwan-Pixel/)

![江湾校区像素版鸟瞰](preview.jpg)

在像素风格的三维校园里自由漫游，切换四季、天气和时间。支持电脑与手机浏览器，需要 WebGL 2。

## 构建

使用 Node.js 20 或更新版本，在仓库根目录运行以下命令。

~~~sh
npm ci
npm run build
~~~

发布文件为 docs/index.html，GitHub Pages 从 main 分支的 docs 目录提供服务。安装 Chrome 后，可运行 npm test 检查取景点、落脚位置与步行路线，或运行 npm run test:release 检查桌面及移动端操作。

## 许可

项目采用 [MITNC-1.1](LICENSE)。随项目分发的 Three.js 保留其 [MIT 许可](vendor/LICENSE)。
