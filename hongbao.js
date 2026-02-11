// 红包小程序逻辑

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取元素
    const hongbao = document.getElementById('hongbao');
    const hongbaoOpen = document.getElementById('hongbaoOpen');
    const closeBtn = document.getElementById('closeBtn');
    
    // 点击红包
    hongbao.addEventListener('click', function() {
        // 添加打开动画
        hongbao.classList.add('hongbao-open-animation');
        
        // 延迟显示红包内容
        setTimeout(function() {
            hongbaoOpen.classList.add('show');
            // 绘制小狗
            drawDog();
            // 创建爱心动画
            createHearts(50);
        }, 600);
    });
    
    // 点击关闭按钮
    closeBtn.addEventListener('click', function() {
        hongbaoOpen.classList.remove('show');
        // 移除打开动画，以便下次点击
        setTimeout(function() {
            hongbao.classList.remove('hongbao-open-animation');
        }, 500);
    });
    
    // 绘制线条小狗
    function drawDog() {
        const canvas = document.getElementById('dogCanvas');
        const ctx = canvas.getContext('2d');
        
        // 清空画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 设置线条样式
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // 绘制头部
        ctx.beginPath();
        ctx.arc(100, 80, 50, 0, Math.PI * 2);
        ctx.stroke();
        
        // 绘制耳朵
        // 左耳朵
        ctx.beginPath();
        ctx.moveTo(70, 50);
        ctx.lineTo(50, 30);
        ctx.lineTo(60, 60);
        ctx.closePath();
        ctx.stroke();
        
        // 右耳朵
        ctx.beginPath();
        ctx.moveTo(130, 50);
        ctx.lineTo(150, 30);
        ctx.lineTo(140, 60);
        ctx.closePath();
        ctx.stroke();
        
        // 绘制眼睛
        // 左眼
        ctx.beginPath();
        ctx.arc(85, 70, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#333';
        ctx.fill();
        
        // 右眼
        ctx.beginPath();
        ctx.arc(115, 70, 8, 0, Math.PI * 2);
        ctx.fill();
        
        // 绘制鼻子
        ctx.beginPath();
        ctx.arc(100, 90, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // 绘制嘴巴
        ctx.beginPath();
        ctx.moveTo(90, 100);
        ctx.quadraticCurveTo(100, 110, 110, 100);
        ctx.stroke();
        
        // 绘制身体
        ctx.beginPath();
        ctx.moveTo(100, 130);
        ctx.lineTo(100, 180);
        ctx.stroke();
        
        // 绘制尾巴
        ctx.beginPath();
        ctx.moveTo(100, 180);
        ctx.quadraticCurveTo(120, 190, 110, 170);
        ctx.stroke();
        
        // 绘制前腿
        // 左腿
        ctx.beginPath();
        ctx.moveTo(90, 180);
        ctx.lineTo(80, 200);
        ctx.stroke();
        
        // 右腿
        ctx.beginPath();
        ctx.moveTo(110, 180);
        ctx.lineTo(120, 200);
        ctx.stroke();
        
        // 绘制后腿
        // 左腿
        ctx.beginPath();
        ctx.moveTo(85, 180);
        ctx.lineTo(75, 195);
        ctx.stroke();
        
        // 右腿
        ctx.beginPath();
        ctx.moveTo(115, 180);
        ctx.lineTo(125, 195);
        ctx.stroke();
        
        // 绘制项圈
        ctx.beginPath();
        ctx.moveTo(80, 110);
        ctx.lineTo(120, 110);
        ctx.strokeStyle = '#e91e63';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // 绘制项圈铃铛
        ctx.beginPath();
        ctx.arc(100, 120, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffeb3b';
        ctx.fill();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    
    // 创建爱心动画
    function createHearts(count) {
        const openContent = document.querySelector('.open-content');
        
        for (let i = 0; i < count; i++) {
            setTimeout(function() {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.textContent = '♥';
                
                // 随机位置
                const x = Math.random() * 100;
                const y = Math.random() * 100;
                
                heart.style.left = x + '%';
                heart.style.top = y + '%';
                
                // 随机动画延迟和持续时间
                const delay = Math.random() * 2;
                const duration = 2 + Math.random() * 2;
                
                heart.style.animationDelay = delay + 's';
                heart.style.animationDuration = duration + 's';
                
                // 随机大小
                const size = 10 + Math.random() * 20;
                heart.style.fontSize = size + 'px';
                
                // 随机颜色
                const colors = ['#e91e63', '#f44336', '#ff5722', '#ff9800'];
                const color = colors[Math.floor(Math.random() * colors.length)];
                heart.style.color = color;
                
                openContent.appendChild(heart);
                
                // 动画结束后移除元素
                setTimeout(function() {
                    heart.remove();
                }, (delay + duration) * 1000);
            }, i * 100);
        }
    }
    
    // 显示当前时间
    function showCurrentTime() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const timeString = `${hours}:${minutes}`;
        
        const systemMessage = document.querySelector('.system-message');
        if (systemMessage) {
            systemMessage.textContent = `今天 ${timeString}`;
        }
    }
    
    // 初始化显示时间
    showCurrentTime();
    
    // 每分钟更新时间
    setInterval(showCurrentTime, 60000);
    
    // 点击外部关闭红包
    hongbaoOpen.addEventListener('click', function(e) {
        if (e.target === hongbaoOpen) {
            closeBtn.click();
        }
    });
    
    // 键盘事件：ESC键关闭红包
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && hongbaoOpen.classList.contains('show')) {
            closeBtn.click();
        }
    });
});

// 页面加载完成后的初始化
window.addEventListener('load', function() {
    // 检查照片是否存在
    const img = new Image();
    img.src = 'dongdong.jpg';
    img.onerror = function() {
        console.log('照片文件不存在，请确保 dongdong.jpg 在正确的位置');
        // 可以在这里添加错误处理，比如显示默认图片
    };
});