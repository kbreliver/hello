# 天气看板 Weather Dashboard

一个现代化、响应式的天气看板应用，提供实时天气信息、24小时预报和7天预报。

## 功能特点

### 🌤️ 核心功能
- **实时天气信息**: 显示当前温度、天气状况、体感温度
- **详细天气数据**: 湿度、能见度、风速、气压、紫外线指数、露点
- **24小时预报**: 逐小时天气预报
- **7天预报**: 未来一周天气趋势
- **城市搜索**: 支持搜索全球城市天气
- **地理定位**: 自动获取当前位置天气

### 🎨 界面特点
- **现代化设计**: 采用最新设计趋势，界面美观简洁
- **响应式布局**: 完美适配桌面、平板、手机等各种设备
- **深色模式**: 自动检测系统主题偏好
- **流畅动画**: 丰富的过渡动画和交互效果
- **无障碍支持**: 支持屏幕阅读器和键盘导航

### ⚡ 技术特点
- **纯前端实现**: 使用HTML、CSS、JavaScript构建
- **模块化架构**: 代码结构清晰，易于维护和扩展
- **性能优化**: 优化加载速度和运行效率
- **错误处理**: 完善的错误提示和重试机制
- **本地存储**: 支持保存用户偏好设置

## 使用方法

### 在线预览
1. 下载项目文件
2. 用浏览器打开 `index.html` 文件
3. 开始使用天气看板

### 本地开发
```bash
# 1. 克隆项目
git clone [项目地址]

# 2. 进入项目目录
cd weather-dashboard

# 3. 安装依赖（可选）
npm install

# 4. 启动本地服务器
npm start
# 或者直接用浏览器打开 index.html
```

## 操作指南

### 🔍 搜索城市天气
1. 在顶部搜索框中输入城市名称
2. 点击搜索按钮或按回车键
3. 查看搜索城市的天气信息

### 📍 获取当前位置天气
1. 点击顶部的定位按钮 📍
2. 允许浏览器获取位置权限
3. 自动显示当前位置的天气

### 🌡️ 切换温度单位
1. 点击当前温度旁边的温度单位按钮
2. 在摄氏度(°C)和华氏度(°F)之间切换

### ⌨️ 键盘快捷键
- `Ctrl/Cmd + K`: 聚焦搜索框
- `Ctrl/Cmd + L`: 获取当前位置
- `Ctrl/Cmd + U`: 切换温度单位

## 文件结构

```
weather-dashboard/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # JavaScript逻辑
├── package.json        # 项目配置
└── README.md          # 说明文档
```

## 技术栈

- **HTML5**: 语义化标签，无障碍支持
- **CSS3**: Flexbox、Grid布局，CSS变量，动画
- **JavaScript ES6+**: 类、模块化、异步编程
- **响应式设计**: 移动端优先，多断点适配
- **PWA就绪**: 支持Service Worker（可扩展）

## 浏览器支持

- ✅ Chrome (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE 11+ (部分功能可能不支持)

## 自定义配置

### 修改默认城市
在 `script.js` 中找到 `loadDefaultWeather()` 方法：
```javascript
async loadDefaultWeather() {
    // 修改默认城市
    await this.getWeatherByCity('上海'); // 改为你想要的城市
}
```

### 添加更多天气数据
可以在 `generateMockWeatherData()` 方法中添加更多天气参数。

### 自定义主题色彩
在 `styles.css` 的 `:root` 选择器中修改CSS变量：
```css
:root {
    --primary-blue: #your-color;
    --secondary-blue: #your-color;
    /* 更多颜色变量... */
}
```

## 注意事项

### API 说明
当前版本使用模拟数据来展示功能。如需使用真实天气数据，请：

1. 注册 [OpenWeatherMap](https://openweathermap.org/api) 获取API密钥
2. 在 `script.js` 中替换 `API_KEY` 变量
3. 修改相关API调用方法

### 地理定位
- 需要HTTPS环境或localhost才能正常使用地理定位功能
- 用户需要允许浏览器获取位置权限

### 性能建议
- 建议使用现代浏览器以获得最佳体验
- 大屏幕设备上体验更佳
- 确保网络连接稳定

## 开发计划

### 即将推出
- [ ] 天气地图集成
- [ ] 多语言支持
- [ ] 天气警报通知
- [ ] 历史天气数据
- [ ] 自定义主题
- [ ] 桌面小组件

### 已完成功能
- [x] 基础天气显示
- [x] 城市搜索
- [x] 地理定位
- [x] 响应式设计
- [x] 深色模式支持
- [x] 键盘快捷键
- [x] 无障碍支持

## 贡献指南

欢迎提交Issue和Pull Request来改进这个项目！

1. Fork 这个项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 许可证

本项目基于 MIT 许可证开源 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

如有问题或建议，请通过以下方式联系：

- 项目主页: [GitHub Repository]
- 问题反馈: [GitHub Issues]

---

**享受天气查看的乐趣！** 🌈