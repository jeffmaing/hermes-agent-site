// ===== Typewriter Effect =====
const typewriterEl = document.getElementById('typewriter');
const outputEl = document.getElementById('output');

const commands = [
    { cmd: 'hermes --start', tasks: [
        '加载用户记忆... 已记住 47 条偏好',
        '连接飞书... 就绪',
        '检查待办任务... 3 项进行中',
        '初始化完成，等待指令'
    ]},
    { cmd: 'analyze ~/Desktop/经销商数据.xlsx', tasks: [
        '读取文件... 971 行数据',
        '解析经销商名称、学习进度、完成率',
        '生成统计摘要...',
        '输出: 平均完成率 67.3%，Top 10 已标记'
    ]},
    { cmd: 'search --xhs "汽车 科技 AI"', tasks: [
        '搜索小红书...',
        '发现 23 条相关内容',
        '提取热门话题: #智能座舱 #OTA升级 #辅助驾驶',
        '已归档到知识库'
    ]},
    { cmd: 'generate-report --weekly', tasks: [
        '汇总本周数据...',
        '生成周报: 雷克萨斯社区数据分析报告',
        '填充模板... 图表已更新',
        '输出: ~/Desktop/报告_2026.06.11.pptx'
    ]}
];

let cmdIndex = 0;
let charIndex = 0;
let isTyping = true;

function typeCommand() {
    if (cmdIndex >= commands.length) {
        cmdIndex = 0;
        outputEl.innerHTML = '';
    }
    
    const current = commands[cmdIndex];
    
    if (isTyping) {
        if (charIndex < current.cmd.length) {
            typewriterEl.textContent += current.cmd[charIndex];
            charIndex++;
            setTimeout(typeCommand, 50 + Math.random() * 50);
        } else {
            isTyping = false;
            setTimeout(showTasks, 500);
        }
    }
}

function showTasks() {
    const current = commands[cmdIndex];
    outputEl.innerHTML = '';
    
    current.tasks.forEach((task, i) => {
        setTimeout(() => {
            const taskEl = document.createElement('div');
            taskEl.className = 'task';
            taskEl.textContent = task;
            taskEl.style.animationDelay = `${i * 0.1}s`;
            outputEl.appendChild(taskEl);
        }, i * 600);
    });
    
    setTimeout(() => {
        typewriterEl.textContent = '';
        charIndex = 0;
        isTyping = true;
        cmdIndex++;
        setTimeout(typeCommand, 2000);
    }, current.tasks.length * 600 + 3000);
}

// Start typewriter
setTimeout(typeCommand, 1000);

// ===== Number Counter Animation =====
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number');
    
    numbers.forEach(num => {
        const target = parseInt(num.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            num.textContent = Math.floor(current).toLocaleString();
        }, 16);
    });
}

// ===== Chat Demo =====
const chatMessages = document.getElementById('chatMessages');

const conversations = [
    { role: 'user', text: '帮我分析一下这个 Excel 里的经销商数据', time: '10:32' },
    { role: 'agent', text: '好的，我来看看。文件有 971 行数据，包含经销商名称、学习进度和完成率。', time: '10:32' },
    { role: 'agent', text: '📊 统计摘要：\n• 平均完成率：67.3%\n• 达标经销商：612 家（63%）\n• 需关注：359 家（低于 50%）\n\n需要我生成详细报告吗？', time: '10:33' },
    { role: 'user', text: '生成一份周报，用上周的模板', time: '14:15' },
    { role: 'agent', text: '正在生成周报...\n\n✅ 已完成：\n• 数据汇总（本周 vs 上周）\n• 图表更新（3 张）\n• 核心发现已填充\n\n文件已保存：~/Desktop/周报_2026.06.11.pptx', time: '14:16' },
    { role: 'user', text: '搜一下小红书上关于"汽车 科技 AI"的最新内容', time: '16:42' },
    { role: 'agent', text: '🔍 搜索完成，发现 23 条相关内容。\n\n热门话题：\n• #智能座舱 — 讨论量 +45%\n• #OTA升级 — 新增 12 篇\n• #辅助驾驶 — 争议较多\n\n已归档到知识库，需要我整理成报告吗？', time: '16:43' }
];

let messageIndex = 0;

function addMessage() {
    if (messageIndex >= conversations.length) {
        messageIndex = 0;
        chatMessages.innerHTML = '';
    }
    
    const msg = conversations[messageIndex];
    const msgEl = document.createElement('div');
    msgEl.className = `message ${msg.role}`;
    msgEl.innerHTML = `
        <div class="message-bubble">${msg.text.replace(/\n/g, '<br>')}</div>
        <div class="message-time">${msg.time}</div>
    `;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    messageIndex++;
    setTimeout(addMessage, 3000);
}

// ===== Scroll Animations =====
function handleScroll() {
    const elements = document.querySelectorAll('.stat-card, .skill-node, .memory-card, .tool-item');
    
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;
        
        if (isVisible) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

// ===== Intersection Observer for Stats =====
const statsSection = document.querySelector('.stats');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateNumbers();
            statsAnimated = true;
        }
    });
}, { threshold: 0.5 });

statsObserver.observe(statsSection);

// ===== Intersection Observer for Chat =====
const demoSection = document.querySelector('.demo');
let chatStarted = false;

const chatObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !chatStarted) {
            addMessage();
            chatStarted = true;
        }
    });
}, { threshold: 0.3 });

chatObserver.observe(demoSection);

// ===== Init =====
window.addEventListener('scroll', handleScroll);
window.addEventListener('load', () => {
    // Set initial styles for scroll animation
    document.querySelectorAll('.stat-card, .skill-node, .memory-card, .tool-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
    });
    
    handleScroll();
});
