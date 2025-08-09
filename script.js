class WeatherDashboard {
    constructor() {
        // API配置 - 使用免费的天气API
        this.API_KEY = 'demo'; // 使用模拟数据，避免API密钥问题
        this.BASE_URL = 'https://api.openweathermap.org/data/2.5';
        
        // 状态管理
        this.currentUnit = 'metric'; // metric (°C) or imperial (°F)
        this.currentLocation = null;
        this.weatherData = null;
        
        // DOM元素
        this.elements = {
            loading: document.getElementById('loading'),
            error: document.getElementById('error'),
            weatherContent: document.getElementById('weatherContent'),
            cityInput: document.getElementById('cityInput'),
            searchBtn: document.getElementById('searchBtn'),
            locationBtn: document.getElementById('locationBtn'),
            retryBtn: document.getElementById('retryBtn'),
            tempUnit: document.getElementById('tempUnit'),
            
            // 当前天气显示元素
            currentLocation: document.getElementById('currentLocation'),
            currentTemp: document.getElementById('currentTemp'),
            weatherDesc: document.getElementById('weatherDesc'),
            feelsLike: document.getElementById('feelsLike'),
            weatherIcon: document.getElementById('weatherIcon'),
            
            // 详情显示元素
            visibility: document.getElementById('visibility'),
            humidity: document.getElementById('humidity'),
            windSpeed: document.getElementById('windSpeed'),
            pressure: document.getElementById('pressure'),
            uvIndex: document.getElementById('uvIndex'),
            dewPoint: document.getElementById('dewPoint'),
            
            // 预报显示元素
            hourlyData: document.getElementById('hourlyData'),
            dailyData: document.getElementById('dailyData'),
            lastUpdate: document.getElementById('lastUpdate')
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadDefaultWeather();
    }
    
    bindEvents() {
        // 搜索功能
        this.elements.searchBtn.addEventListener('click', () => this.handleSearch());
        this.elements.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });
        
        // 位置功能
        this.elements.locationBtn.addEventListener('click', () => this.getCurrentLocation());
        
        // 重试功能
        this.elements.retryBtn.addEventListener('click', () => this.loadDefaultWeather());
        
        // 温度单位切换
        this.elements.tempUnit.addEventListener('click', () => this.toggleTemperatureUnit());
    }
    
    async loadDefaultWeather() {
        // 默认加载北京天气
        await this.getWeatherByCity('北京');
    }
    
    async handleSearch() {
        const city = this.elements.cityInput.value.trim();
        if (city) {
            await this.getWeatherByCity(city);
            this.elements.cityInput.value = '';
        }
    }
    
    async getCurrentLocation() {
        if (!navigator.geolocation) {
            this.showError('浏览器不支持地理定位功能');
            return;
        }
        
        this.showLoading();
        
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                await this.getWeatherByCoords(latitude, longitude);
            },
            (error) => {
                let message = '获取位置失败';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        message = '用户拒绝了地理定位请求';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        message = '位置信息不可用';
                        break;
                    case error.TIMEOUT:
                        message = '获取位置超时';
                        break;
                }
                this.showError(message);
            }
        );
    }
    
    async getWeatherByCity(city) {
        this.showLoading();
        
        try {
            // 由于API限制，这里使用模拟数据
            const mockData = this.generateMockWeatherData(city);
            await this.simulateAPICall();
            this.displayWeather(mockData);
        } catch (error) {
            this.showError('获取天气信息失败: ' + error.message);
        }
    }
    
    async getWeatherByCoords(lat, lon) {
        this.showLoading();
        
        try {
            // 模拟根据坐标获取天气
            const mockData = this.generateMockWeatherData('当前位置');
            await this.simulateAPICall();
            this.displayWeather(mockData);
        } catch (error) {
            this.showError('获取天气信息失败: ' + error.message);
        }
    }
    
    // 模拟API调用延迟
    simulateAPICall() {
        return new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    }
    
    // 生成模拟天气数据
    generateMockWeatherData(cityName) {
        const weatherConditions = [
            { desc: '晴朗', icon: '01d', temp: 25 },
            { desc: '多云', icon: '02d', temp: 22 },
            { desc: '阴天', icon: '03d', temp: 18 },
            { desc: '小雨', icon: '10d', temp: 16 },
            { desc: '雷阵雨', icon: '11d', temp: 20 },
            { desc: '晴朗', icon: '01d', temp: 28 }
        ];
        
        const current = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        
        // 生成24小时预报
        const hourlyForecast = [];
        for (let i = 0; i < 24; i++) {
            const hour = new Date();
            hour.setHours(hour.getHours() + i);
            const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
            
            hourlyForecast.push({
                time: hour.getHours(),
                temp: condition.temp + Math.floor(Math.random() * 10) - 5,
                desc: condition.desc,
                icon: condition.icon
            });
        }
        
        // 生成7天预报
        const dailyForecast = [];
        const days = ['今天', '明天', '后天', '周四', '周五', '周六', '周日'];
        for (let i = 0; i < 7; i++) {
            const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
            dailyForecast.push({
                day: days[i] || `第${i+1}天`,
                high: condition.temp + Math.floor(Math.random() * 8),
                low: condition.temp - Math.floor(Math.random() * 8),
                desc: condition.desc,
                icon: condition.icon,
                rain: Math.floor(Math.random() * 30) + '%'
            });
        }
        
        return {
            location: cityName,
            current: {
                temp: current.temp,
                feels_like: current.temp + Math.floor(Math.random() * 6) - 3,
                description: current.desc,
                icon: current.icon,
                humidity: Math.floor(Math.random() * 40) + 40,
                visibility: Math.floor(Math.random() * 15) + 5,
                wind_speed: Math.floor(Math.random() * 20) + 5,
                pressure: Math.floor(Math.random() * 50) + 1000,
                uv_index: Math.floor(Math.random() * 10) + 1,
                dew_point: current.temp - Math.floor(Math.random() * 10) - 5
            },
            hourly: hourlyForecast,
            daily: dailyForecast
        };
    }
    
    displayWeather(data) {
        this.weatherData = data;
        this.hideLoading();
        this.hideError();
        this.showWeatherContent();
        
        // 更新当前天气
        this.updateCurrentWeather(data.current, data.location);
        
        // 更新详情
        this.updateWeatherDetails(data.current);
        
        // 更新预报
        this.updateHourlyForecast(data.hourly);
        this.updateDailyForecast(data.daily);
        
        // 更新最后更新时间
        this.updateLastUpdateTime();
    }
    
    updateCurrentWeather(current, location) {
        this.elements.currentLocation.textContent = location;
        this.elements.currentTemp.textContent = this.formatTemperature(current.temp);
        this.elements.weatherDesc.textContent = current.description;
        this.elements.feelsLike.textContent = this.formatTemperature(current.feels_like);
        
        // 设置天气图标
        this.elements.weatherIcon.src = `https://openweathermap.org/img/wn/${current.icon}@2x.png`;
        this.elements.weatherIcon.alt = current.description;
    }
    
    updateWeatherDetails(current) {
        this.elements.visibility.textContent = `${current.visibility} km`;
        this.elements.humidity.textContent = `${current.humidity}%`;
        this.elements.windSpeed.textContent = `${current.wind_speed} km/h`;
        this.elements.pressure.textContent = `${current.pressure} hPa`;
        this.elements.uvIndex.textContent = this.getUVIndexText(current.uv_index);
        this.elements.dewPoint.textContent = this.formatTemperature(current.dew_point);
    }
    
    updateHourlyForecast(hourlyData) {
        this.elements.hourlyData.innerHTML = '';
        
        hourlyData.slice(0, 24).forEach(hour => {
            const hourElement = document.createElement('div');
            hourElement.className = 'hourly-item';
            
            const timeStr = hour.time === new Date().getHours() ? '现在' : 
                           `${hour.time.toString().padStart(2, '0')}:00`;
            
            hourElement.innerHTML = `
                <div class="hourly-time">${timeStr}</div>
                <div class="hourly-icon">
                    <img src="https://openweathermap.org/img/wn/${hour.icon}.png" alt="${hour.desc}">
                </div>
                <div class="hourly-temp">${this.formatTemperature(hour.temp)}</div>
                <div class="hourly-desc">${hour.desc}</div>
            `;
            
            this.elements.hourlyData.appendChild(hourElement);
        });
    }
    
    updateDailyForecast(dailyData) {
        this.elements.dailyData.innerHTML = '';
        
        dailyData.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'daily-item';
            
            dayElement.innerHTML = `
                <div class="daily-date">${day.day}</div>
                <div class="daily-icon">
                    <img src="https://openweathermap.org/img/wn/${day.icon}.png" alt="${day.desc}">
                </div>
                <div class="daily-desc">${day.desc}</div>
                <div class="daily-temps">
                    <span class="daily-high">${this.formatTemperature(day.high)}</span>
                    <span class="daily-low">${this.formatTemperature(day.low)}</span>
                </div>
                <div class="daily-rain">${day.rain}</div>
            `;
            
            this.elements.dailyData.appendChild(dayElement);
        });
    }
    
    updateLastUpdateTime() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('zh-CN', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        this.elements.lastUpdate.textContent = `最后更新: ${timeStr}`;
    }
    
    toggleTemperatureUnit() {
        this.currentUnit = this.currentUnit === 'metric' ? 'imperial' : 'metric';
        this.elements.tempUnit.textContent = this.currentUnit === 'metric' ? '°C' : '°F';
        
        if (this.weatherData) {
            // 重新显示温度信息
            this.updateCurrentWeather(this.weatherData.current, this.weatherData.location);
            this.updateWeatherDetails(this.weatherData.current);
            this.updateHourlyForecast(this.weatherData.hourly);
            this.updateDailyForecast(this.weatherData.daily);
        }
    }
    
    formatTemperature(temp) {
        if (this.currentUnit === 'imperial') {
            // 转换为华氏度
            temp = (temp * 9/5) + 32;
        }
        return Math.round(temp) + (this.currentUnit === 'metric' ? '°C' : '°F');
    }
    
    getUVIndexText(uvIndex) {
        if (uvIndex <= 2) return '低';
        if (uvIndex <= 5) return '中等';
        if (uvIndex <= 7) return '高';
        if (uvIndex <= 10) return '很高';
        return '极高';
    }
    
    showLoading() {
        this.elements.loading.classList.remove('hidden');
        this.elements.error.classList.add('hidden');
        this.elements.weatherContent.classList.add('hidden');
    }
    
    hideLoading() {
        this.elements.loading.classList.add('hidden');
    }
    
    showError(message) {
        this.hideLoading();
        this.elements.weatherContent.classList.add('hidden');
        document.getElementById('errorMessage').textContent = message;
        this.elements.error.classList.remove('hidden');
    }
    
    hideError() {
        this.elements.error.classList.add('hidden');
    }
    
    showWeatherContent() {
        this.elements.weatherContent.classList.remove('hidden');
        this.elements.weatherContent.classList.add('fade-in');
    }
}

// 实用工具函数
class WeatherUtils {
    // 根据天气状况返回建议
    static getWeatherAdvice(description, temp) {
        const advice = [];
        
        if (temp < 0) {
            advice.push('天气寒冷，请注意保暖');
        } else if (temp < 10) {
            advice.push('气温较低，建议穿外套');
        } else if (temp > 30) {
            advice.push('天气炎热，注意防暑降温');
        }
        
        if (description.includes('雨')) {
            advice.push('今天有雨，请携带雨具');
        }
        
        if (description.includes('雪')) {
            advice.push('今天有雪，路面湿滑，注意安全');
        }
        
        return advice;
    }
    
    // 格式化日期
    static formatDate(date) {
        return date.toLocaleDateString('zh-CN', {
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        });
    }
    
    // 获取天气图标的本地路径（如果有本地图标的话）
    static getLocalWeatherIcon(iconCode) {
        const iconMap = {
            '01d': '☀️', '01n': '🌙',
            '02d': '⛅', '02n': '☁️',
            '03d': '☁️', '03n': '☁️',
            '04d': '☁️', '04n': '☁️',
            '09d': '🌧️', '09n': '🌧️',
            '10d': '🌦️', '10n': '🌧️',
            '11d': '⛈️', '11n': '⛈️',
            '13d': '❄️', '13n': '❄️',
            '50d': '🌫️', '50n': '🌫️'
        };
        
        return iconMap[iconCode] || '🌤️';
    }
}

// 性能监控
class PerformanceMonitor {
    constructor() {
        this.metrics = {
            apiCalls: 0,
            loadTime: 0,
            errors: 0
        };
    }
    
    recordAPICall() {
        this.metrics.apiCalls++;
    }
    
    recordLoadTime(time) {
        this.metrics.loadTime = time;
    }
    
    recordError() {
        this.metrics.errors++;
    }
    
    getMetrics() {
        return this.metrics;
    }
}

// 本地存储管理
class StorageManager {
    static setItem(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn('无法保存到本地存储:', error);
        }
    }
    
    static getItem(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.warn('无法从本地存储读取:', error);
            return null;
        }
    }
    
    static removeItem(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.warn('无法从本地存储删除:', error);
        }
    }
    
    // 保存最近搜索的城市
    static saveRecentCity(city) {
        const recent = this.getItem('recentCities') || [];
        if (!recent.includes(city)) {
            recent.unshift(city);
            // 只保留最近5个城市
            if (recent.length > 5) {
                recent.pop();
            }
            this.setItem('recentCities', recent);
        }
    }
    
    static getRecentCities() {
        return this.getItem('recentCities') || [];
    }
}

// 主题管理
class ThemeManager {
    constructor() {
        this.currentTheme = this.getStoredTheme() || this.getPreferredTheme();
        this.applyTheme(this.currentTheme);
    }
    
    getStoredTheme() {
        return StorageManager.getItem('theme');
    }
    
    getPreferredTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        StorageManager.setItem('theme', theme);
        this.currentTheme = theme;
    }
    
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
    }
}

// 键盘快捷键支持
class KeyboardShortcuts {
    constructor(dashboard) {
        this.dashboard = dashboard;
        this.bindShortcuts();
    }
    
    bindShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K: 聚焦搜索框
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.dashboard.elements.cityInput.focus();
            }
            
            // Ctrl/Cmd + L: 获取当前位置
            if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
                e.preventDefault();
                this.dashboard.getCurrentLocation();
            }
            
            // Ctrl/Cmd + U: 切换温度单位
            if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
                e.preventDefault();
                this.dashboard.toggleTemperatureUnit();
            }
        });
    }
}

// 无障碍功能增强
class AccessibilityManager {
    static announceWeatherUpdate(location, temperature, description) {
        const message = `${location}当前天气：${description}，温度${temperature}`;
        this.announceToScreenReader(message);
    }
    
    static announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        // 清理公告元素
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    // 创建主应用实例
    const weatherDashboard = new WeatherDashboard();
    
    // 初始化其他管理器
    const performanceMonitor = new PerformanceMonitor();
    const themeManager = new ThemeManager();
    const keyboardShortcuts = new KeyboardShortcuts(weatherDashboard);
    
    // 记录页面加载时间
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        performanceMonitor.recordLoadTime(loadTime);
        console.log(`页面加载时间: ${loadTime.toFixed(2)}ms`);
    });
    
    // 错误处理
    window.addEventListener('error', (e) => {
        performanceMonitor.recordError();
        console.error('应用错误:', e.error);
    });
    
    // 监听网络状态
    window.addEventListener('online', () => {
        console.log('网络连接已恢复');
        weatherDashboard.loadDefaultWeather();
    });
    
    window.addEventListener('offline', () => {
        console.log('网络连接已断开');
        weatherDashboard.showError('网络连接已断开，请检查网络设置');
    });
    
    // 添加服务工作者支持（PWA）
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker 注册成功:', registration);
            })
            .catch(error => {
                console.log('Service Worker 注册失败:', error);
            });
    }
    
    console.log('天气看板应用初始化完成');
});