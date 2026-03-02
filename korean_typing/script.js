// script.js - 韩语打字练习，核心逻辑实现

/* ==== 1. 状态和变量区 ==== */
// 练习：在这里定义你需要用到的全局变量
let currentSentence = "";
let currentPronunciation = ""; // 当前句子的读音
let typedText = "";
let startTime = null;

// 根据记忆曲线管理词汇/句子状态（例如：基于艾宾浩斯记忆曲线）
// 练习：定义一个对象数组或类，用来存储每个句子的复习状态
// 示例结构： { id: 1, text: "안녕하세요", pronun: "annyeonghaseyo", nextReviewTime: 167... , interval: 1, easiness: 2.5 }
let practiceItems = [];

/* ==== 2. 获取句子的核心业务 ==== */
// 1. AI 调用获取适合初学者的韩语句子 (这里可以通过 fetch 调用真实的 API)
async function fetchKoreanSentenceFromAI() {
    // 练习：实现调用 AI 接口的逻辑。
    // 比如：传入用户的级别 "beginner"，AI 返回带有读音的句子。
    // 对于初期测试，你可以先用一个本地的假数据数组来模拟返回。
    const mockData = [
        { text: "안녕하세요", pronun: "an nyeong ha se yo", translation: "你好" },
        { text: "감사합니다", pronun: "gam sa ham ni da", translation: "谢谢" },
        { text: "사랑해요", pronun: "sa rang hae yo", translation: "我爱你" }
    ];

    // 练习：从数据中心获取句子，并选择一个符合当前记忆曲线需要复习的句子，
    // 或者生成一个新句子。
    
    return mockData[0]; // 模拟返回第一条
}


/* ==== 3. UI 渲染与更新区 ==== */
// 练习：编写一个渲染键盘的函数，动态生成 HTML 写入给页面的 #virtual-keyboard
function renderVirtualKeyboard() {
    // 提示：可以用数组去定义每一行的按键，比如韩国 2-set 键盘
    const row1 = ['ㅂ','ㅈ','ㄷ','ㄱ','ㅅ','ㅛ','ㅕ','ㅑ','ㅐ','ㅔ'];
    const row2 = ['ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅗ','ㅓ','ㅏ','ㅣ'];
    const row3 = ['ㅋ','ㅌ','ㅊ','ㅍ','ㅠ','ㅜ','ㅡ'];
    // 然后利用 document.createElement 或者模板字符串，将它们塞进 .keyboard 容器
}

// 练习：更新打字界面的文字显示，高亮已输入的正确/错误字符
function updateSentenceDisplay() {
    const sentenceContainer = document.getElementById("target-sentence");
    // 拆分 currentSentence 为单个字符，使用 <span> 包裹。
    // 判断已输入的 typedText，如果在对应位置匹配，添加 ".correct" class，不匹配添加 ".incorrect"。
}


/* ==== 4. 打字逻辑与事件监听 ==== */
// 当物理键盘被按下的监听
document.addEventListener("keydown", (event) => {
    // 练习：
    // 1. 检查 event.key 是否是有效的韩语/英文字符。
    // 2. 如果是 Backspace，则删除 typedText 最后一个字符。
    // 3. 将 event.key 添加到 typedText，然后调用 updateSentenceDisplay() 触发页面更新。
    // 4. 让虚拟键盘上对应的键位高亮（为对应的 DOM 元素添加 "pressed" class）。

    // 注意：韩文字符的输入法组合行为（IME 组合）可能比较复杂，考虑使用 "compositionstart" / "compositionupdate" / "compositionend" 或者直接比对输入框文本。
    
    // 如果是第一个字符被按下，记录 startTime 以便计算打字速度（WPM）。
});

document.addEventListener("keyup", (event) => {
    // 练习：在这里移除虚拟键盘上高亮的 "pressed" class
});

/* ==== 5. 数据统计与记忆曲线更新 ==== */
// 练习：当一句话打完的时候，评估用户的正确率和速度
function calculateStats() {
    // 计算 WPM，计算正确率 (Accuracy = 正确字符数 / 总时长)
}

// 练习：根据用户的打字数据（如用时较长，或错误较多），更新当前的句子的间隔时间 (Spaced Repetition 算法核心，类似 Anki)
function updateMemoryCurve(item, isPerfect) {
    if (isPerfect) {
        // 表现好，加大复习间隔
        // item.interval *= item.easiness;
    } else {
        // 表现差，缩短或重置复习间隔
        // item.interval = 1;
    }
    // item.nextReviewTime = Date.now() + (item.interval * 86400000); // 下一次复习的时间戳
}

/* ==== 6. 初始化 ==== */
// 当页面加载完成时执行
window.onload = async () => {
    // 1. 渲染虚拟键盘
    renderVirtualKeyboard();
    // 2. 获取第一句话
    const data = await fetchKoreanSentenceFromAI();
    currentSentence = data.text;
    currentPronunciation = data.pronun;
    // 3. 更新界面展示
    updateSentenceDisplay();
};
