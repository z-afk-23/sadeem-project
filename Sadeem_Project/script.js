const STORAGE_KEY = "sadeem_cosmic_network_v6";
const DEFAULT_PASSCODE = "12345";

const RANDOM_POSTS_POOL = [
    {
        author: "م. سارة العلي",
        handle: "@sara_dev",
        community: "r/سوق_العمل",
        postType: "فرصة / سوق عمل",
        content: "فرص العمل البرمجية عن بُعد تزداد سنوياً، والتركيز على بناء مشاريع مكتملة قابلة للتجربة المباشرة يمنحك أفضلية كبيرة.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
    },
    {
        author: "علي الربيعي",
        handle: "@ali_flutter",
        community: "r/تطوير_الويب",
        postType: "نقاش عام",
        content: "التنقل السلس بين الصفحات والبحث الفوري وتصفية المحتوى حسب المجتمعات تحسن تجربة المستخدم بشكل واضح.",
        image: ""
    },
    {
        author: "د. نور الهدى",
        handle: "@noor_ai",
        community: "r/الذكاء_الاصطناعي",
        postType: "فكرة مشروع",
        content: "فكرة مشروع: مساعد ذكي يلخص نقاشات المبرمجين ويقترح هياكل قواعد بيانات ومعمارية أولية للمشاريع الناشئة.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
    },
    {
        author: "مصطفى الكناني",
        handle: "@mustafa_sec",
        community: "r/أفكار_مشاريع",
        postType: "فكرة مشروع",
        content: "فكرة مشروع: منصة لتقييم نماذج المشاريع البرمجية ومشاركة ملاحظات المراجعة بين الفرق التقنية والمشرفين.",
        image: ""
    },
    {
        author: "زينب قاسم",
        handle: "@zainab_ui",
        community: "r/تطوير_الويب",
        postType: "نقاش عام",
        content: "التناسق اللوني والخطوط الواضحة والخلفيات الهادئة تزيد من تركيز المستخدم وتجعل التصفح مريحاً للعين.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
    },
    {
        author: "كرار الشمري",
        handle: "@karrar_db",
        community: "r/سوق_العمل",
        postType: "فرصة / سوق عمل",
        content: "إتقان أساسيات تصميم قواعد البيانات وهيكلة الواجهات وبناء واجهات برمجية نظيفة يفتح أبواباً ممتازة في سوق البرمجيات.",
        image: ""
    },
    {
        author: "مريم الجبوري",
        handle: "@maryam_pm",
        community: "r/أفكار_مشاريع",
        postType: "فكرة مشروع",
        content: "فكرة مشروع: لوحة متابعة للأفكار البرمجية تربط صاحب الفكرة بمبرمج واجهات ومطور خوادم ومختبر جودة.",
        image: ""
    },
    {
        author: "أحمد الساعدي",
        handle: "@ahmed_backend",
        community: "r/تطوير_الويب",
        postType: "نقاش عام",
        content: "تخزين الحالة محلياً في المتصفح يضمن عدم ضياع بيانات المستخدم عند تحديث الصفحة أو التنقل السريع.",
        image: ""
    }
];

const RANDOM_MESSAGES_POOL = [
    "مرحباً، هل اطلعت على المنشورات الجديدة في قسم سوق العمل؟",
    "فكرة المشروع الجديدة ممتازة وتناسب متطلبات السوق الحالية.",
    "يمكننا مراجعة تفاصيل الواجهات وتجربة الميزات معاً.",
    "هل لديك مقترح جديد نضيفه في مجتمع أفكار المشاريع؟",
    "تنظيم المحادثات والوصول السريع للرسائل أصبح أوضح بكثير."
];

const RANDOM_AUTO_COMMENTS = [
    "طرح ممتاز ومناسب لسوق العمل البرمجي.",
    "فكرة قابلة للتطوير وإضافة ميزات جديدة.",
    "شرح واضح ومباشر."
];

const SMART_REPLIES = [
    "أهلاً بك، وصلت رسالتك بنجاح.",
    "فكرة رائعة جداً، نتفق معك في هذا التوجه البرمجي.",
    "تم استلام رسالتك ويمكننا متابعة النقاش في أي وقت.",
    "ممتاز، شكراً لمشاركتك وتواصلك."
];

const DEFAULT_STATE = {
    isLoggedIn: false,
    user: {
        displayName: "مستخدم جديد",
        username: "سديم",
        password: DEFAULT_PASSCODE
    },
    currentCommunity: "all",
    sortBy: "latest",
    searchQuery: "",
    activeChatId: "chat_1",
    unreadCount: 3,
    posts: [
        {
            id: "post_1",
            author: "ابرار حازم حسين & زهراء حميد طعيمه",
            handle: "@سديم",
            community: "r/أفكار_مشاريع",
            postType: "فكرة مشروع",
            time: "منذ دقيقة",
            content: "أهلاً بكم في منصة سديم بإشراف د. سراج رزوقي عباس. تجمع المنصة بين سرعة التدوين وتنظيم المجتمعات التقنية مع سوق برمجي وأفكار مشاريع ومراسلات فورية.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
            votes: 58,
            voted: true,
            bookmarked: true,
            comments: [
                { user: "علي الربيعي", text: "الدمج بين المجتمعات والمراسلات مرتب جداً." }
            ]
        },
        {
            id: "post_2",
            author: "م. حسام الطائي",
            handle: "@hussam_dev",
            community: "r/سوق_العمل",
            postType: "فرصة / سوق عمل",
            time: "منذ 4 دقائق",
            content: "أبرز ما يبحث عنه سوق العمل البرمجي اليوم: القدرة على بناء واجهات تفاعلية، فهم منطق البيانات، وعرض مشاريع حقيقية تعمل أمام العميل أو المقيم.",
            image: "",
            votes: 45,
            voted: false,
            bookmarked: false,
            comments: [
                { user: "م. سارة العلي", text: "نقطة مهمة جداً للخريجين الجدد." }
            ]
        },
        {
            id: "post_3",
            author: "م. سارة العلي",
            handle: "@sara_ui",
            community: "r/تطوير_الويب",
            postType: "نقاش عام",
            time: "منذ 8 دقائق",
            content: "الواجهات الهادئة والألوان المتناسقة تمنح المستخدم راحة أكبر أثناء القراءة والتنقل بين الأقسام.",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
            votes: 39,
            voted: false,
            bookmarked: true,
            comments: []
        },
        {
            id: "post_4",
            author: "د. نور الهدى",
            handle: "@noor_ai",
            community: "r/الذكاء_الاصطناعي",
            postType: "فكرة مشروع",
            time: "منذ 14 دقيقة",
            content: "فكرة مشروع: نظام ذكي لتصنيف الأفكار البرمجية حسب مستوى الصعوبة واحتياجات السوق وتقدير خطوات التنفيذ.",
            image: "",
            votes: 34,
            voted: false,
            bookmarked: false,
            comments: []
        },
        {
            id: "post_5",
            author: "مصطفى الكناني",
            handle: "@mustafa_ideas",
            community: "r/أفكار_مشاريع",
            postType: "فكرة مشروع",
            time: "منذ 20 دقيقة",
            content: "فكرة مشروع: منصة مصغرة لتبادل القوالب والأفكار البرمجية بين طلاب علوم الحاسوب وهندسة البرامجيات.",
            image: "",
            votes: 31,
            voted: false,
            bookmarked: false,
            comments: []
        },
        {
            id: "post_6",
            author: "زينب قاسم",
            handle: "@zainab_web",
            community: "r/تطوير_الويب",
            postType: "فرصة / سوق عمل",
            time: "منذ 27 دقيقة",
            content: "العمل الحر في تصميم وتطوير المواقع التفاعلية يتطلب سرعة في الاستجابة، ترتيب في الكود، ومرونة في التعديل.",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
            votes: 28,
            voted: false,
            bookmarked: false,
            comments: []
        },
        {
            id: "post_7",
            author: "كرار الشمري",
            handle: "@karrar_tech",
            community: "r/سوق_العمل",
            postType: "نقاش عام",
            time: "منذ 35 دقيقة",
            content: "اختبار الميزات من منظور المستخدم النهائي يكشف فوراً أي مشكلة في التمرير أو عرض الرسائل أو التنقل.",
            image: "",
            votes: 25,
            voted: false,
            bookmarked: false,
            comments: []
        },
        {
            id: "post_8",
            author: "مريم الجبوري",
            handle: "@maryam_pm",
            community: "r/أفكار_مشاريع",
            postType: "فكرة مشروع",
            time: "منذ 42 دقيقة",
            content: "فكرة مشروع: تطبيق لإدارة فرق التطوير الصغيرة وتوزيع المهام البرمجية مع تقارير إنجاز أسبوعية.",
            image: "",
            votes: 22,
            voted: false,
            bookmarked: false,
            comments: []
        },
        {
            id: "post_9",
            author: "أحمد الساعدي",
            handle: "@ahmed_dev",
            community: "r/الذكاء_الاصطناعي",
            postType: "نقاش عام",
            time: "منذ 50 دقيقة",
            content: "توظيف نماذج تحليل النصوص في تصنيف منشورات المجتمعات التقنية يسهل الوصول للمحتوى المفيد بسرعة.",
            image: "",
            votes: 19,
            voted: false,
            bookmarked: false,
            comments: []
        },
        {
            id: "post_10",
            author: "رقية المالكي",
            handle: "@ruqaya_cs",
            community: "r/سوق_العمل",
            postType: "فرصة / سوق عمل",
            time: "منذ ساعة",
            content: "مطلوب مطور واجهات أمامية للعمل على مشروع منصة تعليمية تفاعلية بنظام العمل الجزئي عن بُعد.",
            image: "",
            votes: 17,
            voted: false,
            bookmarked: true,
            comments: []
        },
        {
            id: "post_11",
            author: "يوسف الخفاجي",
            handle: "@yousif_soft",
            community: "r/تطوير_الويب",
            postType: "فكرة مشروع",
            time: "منذ ساعتين",
            content: "فكرة مشروع: محفظة أعمال تفاعلية للمبرمجين تعرض المشاريع الحية وإحصائيات المهارات بشكل مبسط.",
            image: "",
            votes: 15,
            voted: false,
            bookmarked: false,
            comments: []
        }
    ],
    conversations: [
        {
            id: "chat_1",
            name: "م. سارة العلي",
            role: "مهندسة برمجيات",
            messages: [
                { id: "m_1", sender: "them", text: "مرحباً، أهلاً بك في المنصة.", time: "09:10 ص", edited: false },
                { id: "m_2", sender: "me", text: "أهلاً سارة، نختبر الآن نظام الرسائل والمنشورات.", time: "09:11 ص", edited: false },
                { id: "m_3", sender: "them", text: "ممتاز، يمكنك التمرير داخل المحادثة وقراءة جميع الرسائل بوضوح.", time: "09:12 ص", edited: false },
                { id: "m_4", sender: "them", text: "كما يمكنك تعديل أو حذف الرسائل مباشرة من أسفل كل رسالة.", time: "09:13 ص", edited: false }
            ]
        },
        {
            id: "chat_2",
            name: "مجتمع مطوري الويب",
            role: "مجموعة نقاش برمجي",
            messages: [
                { id: "m_5", sender: "them", text: "أهلاً بكم في غرفة نقاش السوق البرمجي والأفكار.", time: "09:20 ص", edited: false },
                { id: "m_6", sender: "them", text: "شاركوا أحدث الأفكار والمشاريع هنا.", time: "09:22 ص", edited: false }
            ]
        },
        {
            id: "chat_3",
            name: "علي الربيعي",
            role: "مطور واجهات وتطبيقات",
            messages: [
                { id: "m_7", sender: "them", text: "هل جربتم تعديل اسم المستخدم وكلمة المرور من تبويب الحساب؟", time: "09:30 ص", edited: false },
                { id: "m_8", sender: "me", text: "نعم، التعديل يعمل ويتم حفظه تلقائياً.", time: "09:32 ص", edited: false }
            ]
        },
        {
            id: "chat_4",
            name: "مريم الجبوري",
            role: "مديرة مشاريع تقنية",
            messages: [
                { id: "m_9", sender: "them", text: "مرحباً، لدينا فكرة مشروع جديدة نود مناقشتها مع الفريق.", time: "09:40 ص", edited: false }
            ]
        },
        {
            id: "chat_5",
            name: "مصطفى الكناني",
            role: "مهندس برمجيات",
            messages: [
                { id: "m_10", sender: "them", text: "أعجبني ترتيب الأقسام وسهولة الوصول للمنشورات المحفوظة.", time: "09:50 ص", edited: false }
            ]
        }
    ]
};

let appState = loadState();
let simInterval = null;
let editingMessageId = null;

function normalizeConversations(convs) {
    return (convs || [])
        .filter(c => c.name && !c.name.includes("سراج رزوقي"))
        .map((c, cIdx) => ({
            ...c,
            messages: (c.messages || []).map((m, mIdx) => ({
                id: m.id || `msg_${cIdx}_${mIdx}_${Math.random().toString(36).slice(2, 7)}`,
                sender: m.sender || "them",
                text: m.text || "",
                time: m.time || "",
                edited: Boolean(m.edited)
            }))
        }));
}

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            const mergedConvs = normalizeConversations(parsed.conversations || DEFAULT_STATE.conversations);
            const fallbackConvs = mergedConvs.length > 0 ? mergedConvs : JSON.parse(JSON.stringify(DEFAULT_STATE.conversations));
            const activeExists = fallbackConvs.some(c => c.id === parsed.activeChatId);
            const mergedUser = {
                ...JSON.parse(JSON.stringify(DEFAULT_STATE.user)),
                ...(parsed.user || {})
            };
            if (!mergedUser.password) {
                mergedUser.password = DEFAULT_PASSCODE;
            }
            return {
                ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
                ...parsed,
                user: mergedUser,
                conversations: fallbackConvs,
                activeChatId: activeExists ? parsed.activeChatId : fallbackConvs[0].id
            };
        } catch (e) {
            return JSON.parse(JSON.stringify(DEFAULT_STATE));
        }
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    updateStats();
    syncUserUI();
}

function showToast(message) {
    const toast = document.getElementById("toastNotification");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString("ar-IQ", { hour: "2-digit", minute: "2-digit" });
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function syncUserUI() {
    const uname = appState.user.username || "سديم";
    const dname = appState.user.displayName || "مستخدم";

    const sideEl = document.getElementById("sidebarUsernameDisplay");
    const postAv = document.getElementById("postComposerAvatar");
    if (sideEl) sideEl.textContent = `@${uname} • ${dname}`;
    if (postAv) postAv.textContent = uname.charAt(0) || "س";

    const dispInput = document.getElementById("accountDisplayNameInput");
    const userInput = document.getElementById("accountUsernameInput");

    if (dispInput) dispInput.value = dname;
    if (userInput) userInput.value = uname;
}

function applyScreenVisibility() {
    const loginScreen = document.getElementById("loginScreen");
    const mainApp = document.getElementById("mainApp");
    const errEl = document.getElementById("loginErrorMsg");

    if (appState.isLoggedIn) {
        loginScreen.classList.remove("active-screen");
        loginScreen.classList.add("hidden-app");
        mainApp.classList.remove("hidden-app");
        if (errEl) errEl.textContent = "";
    } else {
        mainApp.classList.add("hidden-app");
        loginScreen.classList.remove("hidden-app");
        loginScreen.classList.add("active-screen");
        const passInput = document.getElementById("loginPassInput");
        if (passInput) passInput.value = "";
    }
}

document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const enteredName = document.getElementById("loginNameInput").value.trim();
    const enteredPass = document.getElementById("loginPassInput").value;
    const errEl = document.getElementById("loginErrorMsg");
    const currentPass = appState.user.password || DEFAULT_PASSCODE;

    if (!enteredName || !enteredPass) return;

    if (enteredPass !== currentPass) {
        if (errEl) errEl.textContent = "الرمز السري غير صحيح، أدخل الرمز الصحيح للدخول.";
        document.getElementById("loginPassInput").focus();
        return;
    }

    if (errEl) errEl.textContent = "";
    appState.isLoggedIn = true;
    appState.user.displayName = enteredName;
    if (!appState.user.username) {
        appState.user.username = "سديم";
    }

    saveState();
    applyScreenVisibility();
    renderPosts();
    renderConversations();
    renderActiveChat();
});

document.getElementById("updateAccountForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newDisplay = document.getElementById("accountDisplayNameInput").value.trim();
    const newUsername = document.getElementById("accountUsernameInput").value.trim();

    if (!newDisplay || !newUsername) return;

    appState.user.displayName = newDisplay;
    appState.user.username = newUsername;

    saveState();
    showToast("تم حفظ بيانات الحساب");
});

document.getElementById("resetPasswordForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const currentInput = document.getElementById("currentPassResetInput");
    const newInput = document.getElementById("newPassResetInput");
    const confirmInput = document.getElementById("confirmPassResetInput");
    const errEl = document.getElementById("resetPassErrorMsg");

    const currentEntered = currentInput.value;
    const newPass = newInput.value;
    const confirmPass = confirmInput.value;
    const savedPass = appState.user.password || DEFAULT_PASSCODE;

    if (currentEntered !== savedPass) {
        if (errEl) errEl.textContent = "الرمز السري الحالي غير صحيح.";
        currentInput.focus();
        return;
    }

    if (newPass.length < 1) {
        if (errEl) errEl.textContent = "أدخل رمزاً سرياً جديداً.";
        newInput.focus();
        return;
    }

    if (newPass !== confirmPass) {
        if (errEl) errEl.textContent = "الرمز الجديد وتأكيده غير متطابقين.";
        confirmInput.focus();
        return;
    }

    if (errEl) errEl.textContent = "";
    appState.user.password = newPass;
    saveState();

    currentInput.value = "";
    newInput.value = "";
    confirmInput.value = "";
    showToast("تم تحديث الرمز السري بنجاح");
});

document.getElementById("logoutBtn").addEventListener("click", () => {
    appState.isLoggedIn = false;
    saveState();
    applyScreenVisibility();
});

document.getElementById("resetDataBtn").addEventListener("click", () => {
    const keepUser = {
        displayName: appState.user.displayName || "مستخدم جديد",
        username: appState.user.username || "سديم",
        password: appState.user.password || DEFAULT_PASSCODE
    };
    localStorage.removeItem(STORAGE_KEY);
    appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    appState.isLoggedIn = true;
    appState.user = keepUser;
    editingMessageId = null;
    saveState();
    renderPosts();
    renderConversations();
    renderActiveChat();
    updateUnreadBadge();
    showToast("تمت استعادة البيانات الافتراضية");
});

function switchTab(targetTab) {
    document.querySelectorAll(".nav-item").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-tab") === targetTab);
    });
    document.querySelectorAll(".mob-nav-btn").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-tab") === targetTab);
    });
    document.querySelectorAll(".tab-section").forEach(sec => {
        sec.classList.toggle("active", sec.id === `tab-${targetTab}`);
    });

    if (targetTab === "messages") {
        appState.unreadCount = 0;
        updateUnreadBadge();
        saveState();
        renderActiveChat();
    } else if (targetTab === "about") {
        updateStats();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
});

document.querySelectorAll(".mob-nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
});

function updateStats() {
    const totalPosts = appState.posts.length;
    const totalMessages = appState.conversations.reduce((sum, c) => sum + c.messages.length, 0);
    const totalBookmarks = appState.posts.filter(p => p.bookmarked).length;

    const pEl = document.getElementById("statPostsCount");
    const mEl = document.getElementById("statMessagesCount");
    const bEl = document.getElementById("statBookmarksCount");

    if (pEl) pEl.textContent = totalPosts;
    if (mEl) mEl.textContent = totalMessages;
    if (bEl) bEl.textContent = totalBookmarks;
}

function renderPosts() {
    const container = document.getElementById("postsContainer");
    container.innerHTML = "";

    let filteredPosts = [...appState.posts];

    if (appState.currentCommunity === "bookmarks") {
        filteredPosts = filteredPosts.filter(p => p.bookmarked);
    } else if (appState.currentCommunity !== "all") {
        filteredPosts = filteredPosts.filter(p => p.community === appState.currentCommunity);
    }

    const q = (appState.searchQuery || "").trim().toLowerCase();
    if (q) {
        filteredPosts = filteredPosts.filter(p =>
            p.content.toLowerCase().includes(q) ||
            p.author.toLowerCase().includes(q) ||
            p.community.toLowerCase().includes(q) ||
            (p.postType || "").toLowerCase().includes(q)
        );
    }

    if (appState.sortBy === "top") {
        filteredPosts.sort((a, b) => b.votes - a.votes);
    }

    if (filteredPosts.length === 0) {
        container.innerHTML = `<div class="glass-card post-card" style="text-align:center; color:var(--text-muted);">لا توجد منشورات مطابقة.</div>`;
        return;
    }

    filteredPosts.forEach(post => {
        const card = document.createElement("article");
        card.className = "post-card glass-card";
        const initial = post.author.charAt(0);

        const commentsHtml = post.comments.map(c => `
            <div class="comment-item">
                <strong>${escapeHtml(c.user)}:</strong> <span>${escapeHtml(c.text)}</span>
            </div>
        `).join("");

        card.innerHTML = `
            <div class="post-header">
                <div class="author-info">
                    <div class="author-avatar">${escapeHtml(initial)}</div>
                    <div class="author-meta">
                        <h4>${escapeHtml(post.author)}</h4>
                        <span>${escapeHtml(post.handle)} • ${escapeHtml(post.time)}</span>
                    </div>
                </div>
                <div class="post-badges">
                    <span class="type-pill">${escapeHtml(post.postType || "نقاش عام")}</span>
                    <span class="community-pill">${escapeHtml(post.community)}</span>
                </div>
            </div>
            <div class="post-body">${escapeHtml(post.content)}</div>
            ${post.image ? `<img src="${escapeHtml(post.image)}" alt="" class="post-image">` : ""}
            <div class="post-footer">
                <button class="action-chip-btn ${post.voted ? "active-state" : ""}" onclick="toggleVote('${post.id}')">
                    <i class="fas fa-arrow-up"></i> تصويت (${post.votes})
                </button>
                <button class="action-chip-btn" onclick="toggleComments('${post.id}')">
                    <i class="fas fa-comment"></i> تعليقات (${post.comments.length})
                </button>
                <button class="action-chip-btn ${post.bookmarked ? "active-state" : ""}" onclick="toggleBookmark('${post.id}')">
                    <i class="fas fa-bookmark"></i> ${post.bookmarked ? "محفوظ" : "حفظ"}
                </button>
                <button class="action-chip-btn delete-btn" onclick="deletePost('${post.id}')">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
            <div class="comments-box" id="comments-${post.id}">
                <div class="comments-list">${commentsHtml}</div>
                <div class="add-comment-row">
                    <input type="text" id="comment-input-${post.id}" placeholder="أضف تعليقاً...">
                    <button class="secondary-btn" onclick="addComment('${post.id}')">إرسال</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

document.getElementById("publishPostBtn").addEventListener("click", () => {
    const contentEl = document.getElementById("postContentInput");
    const communityEl = document.getElementById("postCommunitySelect");
    const typeEl = document.getElementById("postTypeSelect");
    const imageEl = document.getElementById("postImageSelect");

    const text = contentEl.value.trim();
    if (!text) return;

    const newPost = {
        id: "post_" + Date.now(),
        author: appState.user.displayName || "مستخدم",
        handle: `@${appState.user.username || "سديم"}`,
        community: communityEl.value,
        postType: typeEl.value,
        time: "الآن",
        content: text,
        image: imageEl.value,
        votes: 1,
        voted: true,
        bookmarked: false,
        comments: []
    };

    appState.posts.unshift(newPost);
    saveState();
    renderPosts();

    contentEl.value = "";
    imageEl.value = "";
});

window.toggleVote = function(postId) {
    const post = appState.posts.find(p => p.id === postId);
    if (!post) return;
    post.voted = !post.voted;
    post.votes += post.voted ? 1 : -1;
    saveState();
    renderPosts();
};

window.toggleBookmark = function(postId) {
    const post = appState.posts.find(p => p.id === postId);
    if (!post) return;
    post.bookmarked = !post.bookmarked;
    saveState();
    renderPosts();
};

window.deletePost = function(postId) {
    appState.posts = appState.posts.filter(p => p.id !== postId);
    saveState();
    renderPosts();
};

window.toggleComments = function(postId) {
    const box = document.getElementById(`comments-${postId}`);
    if (box) box.classList.toggle("open");
};

window.addComment = function(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    const text = input.value.trim();
    if (!text) return;

    const post = appState.posts.find(p => p.id === postId);
    if (!post) return;

    post.comments.push({
        user: appState.user.username || "سديم",
        text: text
    });

    saveState();
    renderPosts();
    document.getElementById(`comments-${postId}`).classList.add("open");
};

document.querySelectorAll("#communityFilterList li").forEach(li => {
    li.addEventListener("click", () => {
        document.querySelectorAll("#communityFilterList li").forEach(item => item.classList.remove("active"));
        li.classList.add("active");

        const comm = li.getAttribute("data-community");
        appState.currentCommunity = comm;
        const labelMap = { all: "الكل", bookmarks: "المحفوظات" };
        document.getElementById("currentFilterLabel").textContent = labelMap[comm] || comm;
        saveState();
        renderPosts();
        switchTab("feed");
    });
});

document.getElementById("searchPostsInput").addEventListener("input", (e) => {
    appState.searchQuery = e.target.value;
    saveState();
    renderPosts();
});

document.getElementById("sortLatestBtn").addEventListener("click", function() {
    appState.sortBy = "latest";
    this.classList.add("active");
    document.getElementById("sortTopBtn").classList.remove("active");
    saveState();
    renderPosts();
});

document.getElementById("sortTopBtn").addEventListener("click", function() {
    appState.sortBy = "top";
    this.classList.add("active");
    document.getElementById("sortLatestBtn").classList.remove("active");
    saveState();
    renderPosts();
});

function setTypingIndicator(text) {
    const el = document.getElementById("typingIndicator");
    if (el) el.textContent = text ? `${text} يكتب الآن...` : "";
}

function renderConversations() {
    const list = document.getElementById("conversationsList");
    list.innerHTML = "";

    appState.conversations.forEach(conv => {
        const lastMsg = conv.messages[conv.messages.length - 1];
        const item = document.createElement("div");
        item.className = `conv-item ${conv.id === appState.activeChatId ? "active" : ""}`;
        item.innerHTML = `
            <h4>${escapeHtml(conv.name)}</h4>
            <p>${lastMsg ? escapeHtml(lastMsg.text) : "لا توجد رسائل بعد..."}</p>
        `;
        item.addEventListener("click", () => {
            appState.activeChatId = conv.id;
            editingMessageId = null;
            saveState();
            renderConversations();
            renderActiveChat();
        });
        list.appendChild(item);
    });
}

window.startEditMessage = function(msgId) {
    editingMessageId = msgId;
    renderActiveChat();
    const input = document.getElementById(`edit-msg-input-${msgId}`);
    if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
    }
};

window.cancelEditMessage = function() {
    editingMessageId = null;
    renderActiveChat();
};

window.saveEditMessage = function(msgId) {
    const input = document.getElementById(`edit-msg-input-${msgId}`);
    if (!input) return;
    const updatedText = input.value.trim();
    if (!updatedText) return;

    const conv = appState.conversations.find(c => c.id === appState.activeChatId);
    if (!conv) return;

    const msg = conv.messages.find(m => m.id === msgId);
    if (!msg) return;

    msg.text = updatedText;
    msg.edited = true;
    editingMessageId = null;
    saveState();
    renderConversations();
    renderActiveChat();
    showToast("تم تعديل الرسالة");
};

window.deleteMessage = function(msgId) {
    const conv = appState.conversations.find(c => c.id === appState.activeChatId);
    if (!conv) return;

    conv.messages = conv.messages.filter(m => m.id !== msgId);
    if (editingMessageId === msgId) {
        editingMessageId = null;
    }
    saveState();
    renderConversations();
    renderActiveChat();
    showToast("تم حذف الرسالة");
};

function renderActiveChat() {
    const conv = appState.conversations.find(c => c.id === appState.activeChatId) || appState.conversations[0];
    if (!conv) return;

    document.getElementById("chatPartnerName").textContent = conv.name;
    document.getElementById("chatPartnerRole").textContent = `${conv.role} • متصل الآن`;

    const msgArea = document.getElementById("chatMessagesArea");
    msgArea.innerHTML = "";

    conv.messages.forEach(m => {
        const row = document.createElement("div");
        row.className = `msg-row ${m.sender === "me" ? "sent" : "received"}`;

        if (editingMessageId === m.id) {
            row.innerHTML = `
                <div class="msg-edit-box">
                    <input type="text" id="edit-msg-input-${escapeHtml(m.id)}" class="msg-edit-input" value="${escapeHtml(m.text)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditMessage('${escapeHtml(m.id)}');}else if(event.key==='Escape'){cancelEditMessage();}">
                    <div class="msg-edit-actions">
                        <button type="button" class="msg-edit-save" onclick="saveEditMessage('${escapeHtml(m.id)}')">حفظ</button>
                        <button type="button" class="msg-edit-cancel" onclick="cancelEditMessage()">إلغاء</button>
                    </div>
                </div>
            `;
        } else {
            const editedLabel = m.edited ? " • معدّلة" : "";
            row.innerHTML = `
                <div class="msg-bubble">${escapeHtml(m.text)}</div>
                <div class="msg-meta">
                    <span>${escapeHtml(m.time)}${editedLabel}</span>
                    <div class="msg-actions">
                        <button type="button" class="msg-act-btn" title="تعديل" onclick="startEditMessage('${escapeHtml(m.id)}')">
                            <i class="fas fa-pen"></i> تعديل
                        </button>
                        <button type="button" class="msg-act-btn delete" title="حذف" onclick="deleteMessage('${escapeHtml(m.id)}')">
                            <i class="fas fa-trash"></i> حذف
                        </button>
                    </div>
                </div>
            `;
        }

        msgArea.appendChild(row);
    });

    if (!editingMessageId) {
        msgArea.scrollTop = msgArea.scrollHeight;
    }
}

document.getElementById("sendMessageForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("messageInput");
    const text = input.value.trim();
    if (!text) return;

    const conv = appState.conversations.find(c => c.id === appState.activeChatId);
    if (!conv) return;

    conv.messages.push({
        id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        sender: "me",
        text: text,
        time: getCurrentTime(),
        edited: false
    });

    input.value = "";
    saveState();
    renderConversations();
    renderActiveChat();

    setTypingIndicator(conv.name);

    setTimeout(() => {
        const randomReply = SMART_REPLIES[Math.floor(Math.random() * SMART_REPLIES.length)];
        conv.messages.push({
            id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
            sender: "them",
            text: randomReply,
            time: getCurrentTime(),
            edited: false
        });
        setTypingIndicator("");
        saveState();
        renderConversations();
        renderActiveChat();
    }, 1500);
});

const modal = document.getElementById("newChatModal");
document.getElementById("openNewChatModalBtn").addEventListener("click", () => modal.classList.add("open"));
document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.remove("open"));

document.getElementById("createChatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newChatName").value.trim();
    const role = document.getElementById("newChatRole").value.trim() || "مطور برمجيات";
    const firstMsg = document.getElementById("newChatFirstMsg").value.trim();

    if (!name) return;

    const newConv = {
        id: "chat_" + Date.now(),
        name: name,
        role: role,
        messages: [
            {
                id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
                sender: "them",
                text: firstMsg || "مرحباً بك في محادثة جديدة.",
                time: getCurrentTime(),
                edited: false
            }
        ]
    };

    appState.conversations.unshift(newConv);
    appState.activeChatId = newConv.id;
    editingMessageId = null;
    saveState();
    renderConversations();
    renderActiveChat();

    modal.classList.remove("open");
    document.getElementById("newChatName").value = "";
    switchTab("messages");
});

function updateUnreadBadge() {
    const badge = document.getElementById("unreadBadge");
    badge.textContent = appState.unreadCount;
    badge.style.display = appState.unreadCount > 0 ? "inline-block" : "none";
}

function generateSilentPost() {
    const template = RANDOM_POSTS_POOL[Math.floor(Math.random() * RANDOM_POSTS_POOL.length)];
    const newPost = {
        id: "sim_post_" + Date.now(),
        author: template.author,
        handle: template.handle,
        community: template.community,
        postType: template.postType,
        time: "الآن",
        content: template.content,
        image: template.image,
        votes: Math.floor(Math.random() * 30) + 5,
        voted: false,
        bookmarked: false,
        comments: []
    };

    appState.posts.unshift(newPost);

    if (appState.posts.length > 1) {
        const randomIndex = Math.floor(Math.random() * (appState.posts.length - 1)) + 1;
        appState.posts[randomIndex].votes += Math.floor(Math.random() * 3) + 1;
        if (Math.random() > 0.5) {
            const randomComment = RANDOM_AUTO_COMMENTS[Math.floor(Math.random() * RANDOM_AUTO_COMMENTS.length)];
            appState.posts[randomIndex].comments.push({
                user: "عضو",
                text: randomComment
            });
        }
    }

    saveState();
    renderPosts();
}

function generateIncomingMessage() {
    if (appState.conversations.length === 0) return;
    const targetConv = appState.conversations[Math.floor(Math.random() * appState.conversations.length)];
    const randomText = RANDOM_MESSAGES_POOL[Math.floor(Math.random() * RANDOM_MESSAGES_POOL.length)];

    if (targetConv.id === appState.activeChatId) {
        setTypingIndicator(targetConv.name);
    }

    setTimeout(() => {
        targetConv.messages.push({
            id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
            sender: "them",
            text: randomText,
            time: getCurrentTime(),
            edited: false
        });

        setTypingIndicator("");

        const isMessagesTabActive = document.getElementById("tab-messages").classList.contains("active");
        if (!isMessagesTabActive) {
            appState.unreadCount += 1;
            updateUnreadBadge();
        }

        saveState();
        renderConversations();
        renderActiveChat();
        showToast(`رسالة جديدة من ${targetConv.name}`);
    }, 1200);
}

function startBackgroundActivity() {
    if (simInterval) clearInterval(simInterval);
    simInterval = setInterval(() => {
        if (!appState.isLoggedIn) return;
        generateSilentPost();
        generateIncomingMessage();
    }, 60000);
}

window.addEventListener("DOMContentLoaded", () => {
    syncUserUI();
    applyScreenVisibility();
    renderPosts();
    renderConversations();
    renderActiveChat();
    updateUnreadBadge();
    updateStats();
    startBackgroundActivity();
});