const quotes = [
    { text: "Every small step you take today brings you closer to your dreams.", category: "Life" },
    { text: "Your past does not define your future. Your choices do.", category: "Life" },
    { text: "Success is built through patience, effort, and consistency.", category: "Success" },
    { text: "Do not wait for the perfect moment. Start with what you have.", category: "Success" },
    { text: "Discipline means doing what matters, even when motivation is low.", category: "Discipline" },
    { text: "Small actions repeated daily can create meaningful change.", category: "Discipline" },
    { text: "Believe that you can learn, improve, and become better.", category: "Confidence" },
    { text: "You do not need everyone's approval to believe in yourself.", category: "Confidence" },
    { text: "Dream big, but remember to work for the future you imagine.", category: "Dreams" },
    { text: "Your dreams deserve effort, not just wishes.", category: "Dreams" }
];

function generateQuote() {
    const selectedCategory = document.getElementById("category").value;

    let filteredQuotes = quotes;

    if (selectedCategory !== "all") {
        filteredQuotes = quotes.filter(item => item.category === selectedCategory);
    }

    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    const selectedQuote = filteredQuotes[randomIndex];

    recordGeneratedContent("quote", selectedQuote.text);

    document.getElementById("quote").textContent = '"' + selectedQuote.text + '"';
    document.getElementById("category-label").textContent = selectedQuote.category.toUpperCase();
    document.getElementById("message").textContent = "";
}

function copyQuote() {
    const quoteText = document.getElementById("quote").textContent;
    const message = document.getElementById("message");

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(quoteText)
            .then(() => {
                message.textContent = "Quote copied successfully!";
            })
            .catch(() => copyScriptFallback(quoteText, message));
    } else {
        copyScriptFallback(quoteText, message);
    }
}

// VIDEO SCRIPT GENERATOR

const videoScripts = {
    "never-give-up": {
        hook: "What if the moment you want to quit is the moment everything begins to change?",
        message: "Every setback can teach you something, and every slow step still moves you forward. You do not have to have it all figured out today. Take a breath, find your next small move, and give yourself permission to keep going.",
        middle: "Progress is not always loud or easy to see. Sometimes it is simply choosing to try one more time, even after yesterday was hard. Those quiet choices build strength you can carry into whatever comes next.",
        extended: "There will be days when the finish line feels far away. On those days, focus on the step in front of you, not the whole distance. Rest if you need to, ask for support, and return when you are ready. A pause is not the same as giving up.",
        close: "Keep going. Your next chapter is still yours to write."
    },
    "life-struggles": {
        hook: "If life feels heavy right now, remember: this moment is not your whole story.",
        message: "Hard seasons can make it difficult to see a way forward, but you do not need to solve everything at once. Begin with one kind choice for yourself and one manageable step. Strength can look like asking for help, starting again, or simply making it through today.",
        middle: "You are allowed to move at your own pace. Healing and change rarely follow a straight line, and a difficult day does not erase the progress you have made. Notice the small things you are still doing to care for yourself.",
        extended: "When the road feels uncertain, return to what you can influence: how you treat yourself, who you reach out to, and the next action you take. You do not have to carry every burden alone. Let support in, give yourself patience, and take tomorrow one step at a time.",
        close: "You have made it through hard days before. Keep making room for better ones."
    },
    "success-mindset": {
        hook: "Success is not a lucky break. It is built in the choices nobody applauds.",
        message: "A strong mindset does not mean every plan works on the first try. It means you learn, adjust, and keep your attention on what matters. Set a clear goal, show up consistently, and measure progress by the effort and growth you can control.",
        middle: "There is no need to race someone else's timeline. Build skills one day at a time, welcome useful feedback, and treat mistakes as information rather than a final judgment. Consistent work turns a distant idea into something real.",
        extended: "Some days your results will arrive slowly. Keep refining your approach and celebrating the habits that move you forward. Choose focus over comparison, preparation over excuses, and patience over the demand for instant proof. The person you become along the way matters as much as the goal.",
        close: "Keep building with purpose. Your steady effort is creating momentum."
    },
    "self-discipline": {
        hook: "Motivation may get you started, but your daily choices carry you further.",
        message: "Discipline is not about being perfect or punishing yourself. It is deciding what matters and making it easier to follow through. Break the goal into a small action, choose when you will do it, and begin before you feel completely ready.",
        middle: "When your energy dips, make the next step smaller, not impossible. A few focused minutes can keep a promise alive. Every time you return to a useful habit, you strengthen trust in yourself.",
        extended: "Build a routine that respects your real life. Remove one distraction, prepare what you need ahead of time, and give yourself credit for showing up. If you miss a day, skip the shame and restart with the next opportunity. Consistency grows from returning, not from never stumbling.",
        close: "Choose the next right action. That is how lasting discipline is made."
    },
    "believe-in-yourself": {
        hook: "You do not need to feel fearless to take a step toward what you want.",
        message: "Belief in yourself is something you can build through action. Try, learn, and notice the evidence that you are growing. You have faced challenges before, and you can meet this one with curiosity, courage, and a little patience.",
        middle: "Other people may not understand your vision, and that does not make it less worth exploring. Listen to advice that helps you grow, but do not let doubt make every decision for you. Your voice deserves to be part of the conversation.",
        extended: "Confidence does not mean knowing exactly how everything will turn out. It means trusting yourself to learn along the way. Keep promises you make to yourself, celebrate progress that may seem small, and remember that being a beginner is a brave place to start.",
        close: "Trust your ability to grow. Take that step, and let yourself surprise you."
    }
};

function generateScript() {
    const topic = document.getElementById("script-topic").value;
    const duration = Number(document.getElementById("script-duration").value);
    const script = videoScripts[topic];
    const parts = [script.hook, script.message];

    if (duration >= 60) parts.push(script.middle);
    if (duration >= 90) parts.push(script.extended);

    parts.push(script.close);

    const generatedScript = parts.join("\n\n");

    recordGeneratedContent("script", generatedScript);

    document.getElementById("script-output").textContent = generatedScript;
    document.getElementById("script-message").textContent = "";
}

function copyScript() {
    const output = document.getElementById("script-output").textContent;
    const message = document.getElementById("script-message");

    if (output === "Your video script will appear here.") {
        message.textContent = "Generate a script before copying.";
        return;
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(output)
            .then(() => {
                message.textContent = "Script copied successfully!";
            })
            .catch(() => copyScriptFallback(output, message));
    } else {
        copyScriptFallback(output, message);
    }
}

function copyScriptFallback(text, message) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = text;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";

    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    try {
        const copied = document.execCommand("copy");
        message.textContent = copied
            ? "Copied successfully!"
            : "Copy is unavailable in this browser.";
    } catch (error) {
        message.textContent = "Copy is unavailable in this browser.";
    } finally {
        document.body.removeChild(temporaryInput);
    }
}

// CAPTION AND HASHTAG GENERATOR

const captionTemplates = {
    motivation: {
        tiktok: "One brave choice can change the direction of your whole day. Make yours count.",
        facebook: "You don't have to feel ready to begin. Take one small step today, and let your courage grow with you.",
        youtube: "Your next chapter starts with the step you take today. Keep moving, even if it is small."
    },
    success: {
        tiktok: "Quiet work. Clear goals. One more step. That's how you build the future you believe in.",
        facebook: "Success is often made in ordinary moments: showing up, learning from a setback, and choosing to try again.",
        youtube: "Don't wait for a perfect path. Build your way forward with patience, practice, and purpose."
    },
    discipline: {
        tiktok: "Make the promise small. Keep it today. Repeat tomorrow. That's how discipline takes root.",
        facebook: "Discipline isn't perfection; it's returning to what matters, one choice at a time. Give yourself a clear next step and begin.",
        youtube: "When motivation gets quiet, let your next small habit speak. Keep showing up for yourself."
    },
    "self-improvement": {
        tiktok: "You don't need a whole new life by Monday. Just one better choice today.",
        facebook: "Growth can be quiet: a lesson accepted, a habit improved, or a kinder way of speaking to yourself. Keep making room to grow.",
        youtube: "Measure your growth by how far you've learned to go, not by someone else's pace."
    },
    "life-lessons": {
        tiktok: "Some detours teach you what the fast road never could. Keep the lesson, keep going.",
        facebook: "Not every hard moment is a failure. Sometimes it shows you what you value, where you need support, and how you want to move forward.",
        youtube: "A difficult chapter can hold a useful lesson without defining the whole story. Keep writing."
    }
};

const topicHashtags = {
    motivation: ["#DailyMotivation", "#KeepGoing", "#OneStepForward", "#ChooseGrowth"],
    success: ["#BuildYourFuture", "#SteadyProgress", "#PurposefulWork", "#SuccessMindset"],
    discipline: ["#DailyDiscipline", "#SmallHabits", "#ShowUpForYourself", "#ConsistencyCounts"],
    "self-improvement": ["#GrowAtYourPace", "#BetterEveryDay", "#PersonalGrowth", "#KeepLearning"],
    "life-lessons": ["#LessonsInLife", "#KeepMovingForward", "#NewPerspective", "#YourNextChapter"]
};

const platformHashtags = {
    tiktok: ["#MotivationTok", "#MindsetTok"],
    facebook: ["#Inspiration", "#PositiveMindset"],
    youtube: ["#Shorts", "#YouTubeShorts"]
};

const platformNames = {
    tiktok: "TikTok",
    facebook: "Facebook",
    youtube: "YouTube Shorts"
};

const topicNames = {
    motivation: "Motivation",
    success: "Success",
    discipline: "Discipline",
    "self-improvement": "Self Improvement",
    "life-lessons": "Life Lessons"
};

const captionPlatform = document.getElementById("caption-platform");
const captionTopic = document.getElementById("caption-topic");
const captionOutput = document.getElementById("caption-output");
const hashtagOutput = document.getElementById("hashtag-output");
const captionMessage = document.getElementById("caption-message");

function generateCaption() {
    const platform = captionPlatform.value;
    const topic = captionTopic.value;

    captionOutput.textContent = captionTemplates[topic][platform];

    recordGeneratedContent("caption", captionOutput.textContent);

    captionMessage.textContent =
        `${topicNames[topic]} caption prepared for ${platformNames[platform]}.`;
}

function generateHashtags() {
    const platform = captionPlatform.value;
    const topic = captionTopic.value;

    hashtagOutput.textContent =
        [...topicHashtags[topic], ...platformHashtags[platform]].join(" ");

    captionMessage.textContent =
        `Hashtags prepared for ${topicNames[topic]} on ${platformNames[platform]}.`;
}

function copyCaptionContent(element, placeholder) {
    const text = element.textContent;

    if (text === placeholder) {
        captionMessage.textContent = "Generate this content before copying.";
        return;
    }

    const reportCopy = success => {
        captionMessage.textContent = success
            ? "Copied successfully!"
            : "Copy is unavailable in this browser.";
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
            .then(() => reportCopy(true))
            .catch(() => copyCaptionFallback(text, reportCopy));
    } else {
        copyCaptionFallback(text, reportCopy);
    }
}

function copyCaptionFallback(text, reportCopy) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = text;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";

    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    try {
        reportCopy(document.execCommand("copy"));
    } catch (error) {
        reportCopy(false);
    } finally {
        temporaryInput.remove();
    }
}

document.getElementById("generate-caption").addEventListener("click", generateCaption);
document.getElementById("generate-hashtags").addEventListener("click", generateHashtags);

document.getElementById("copy-caption").addEventListener("click", () => {
    copyCaptionContent(captionOutput, "Your motivational caption will appear here.");
});

document.getElementById("copy-hashtags").addEventListener("click", () => {
    copyCaptionContent(hashtagOutput, "Your hashtags will appear here.");
});

// CONTENT LIBRARY AND DASHBOARD

const libraryStorageKey = "motivision-content-library";
const libraryList = document.getElementById("library-list");
const libraryMessage = document.getElementById("library-message");

let activeLibraryFilter = "all";
let savedContent = [];

try {
    const storedContent = JSON.parse(localStorage.getItem(libraryStorageKey) || "[]");

    if (Array.isArray(storedContent)) {
        savedContent = storedContent.filter(item =>
            item &&
            ["quote", "script", "caption"].includes(item.type) &&
            typeof item.text === "string" &&
            typeof item.date === "string"
        );
    }
} catch (error) {
    libraryMessage.textContent =
        "Saved content could not be loaded from this browser.";
}

const analyticsStorageKey = "motivision-dashboard-analytics";

let analyticsData = {
    quotes: 0,
    scripts: 0,
    captions: 0,
    activities: []
};

try {
    const storedAnalytics = JSON.parse(
        localStorage.getItem(analyticsStorageKey) || "null"
    );

    if (storedAnalytics && typeof storedAnalytics === "object") {
        analyticsData.quotes =
            Number.isFinite(storedAnalytics.quotes) && storedAnalytics.quotes >= 0
                ? storedAnalytics.quotes : 0;

        analyticsData.scripts =
            Number.isFinite(storedAnalytics.scripts) && storedAnalytics.scripts >= 0
                ? storedAnalytics.scripts : 0;

        analyticsData.captions =
            Number.isFinite(storedAnalytics.captions) && storedAnalytics.captions >= 0
                ? storedAnalytics.captions : 0;

        analyticsData.activities = Array.isArray(storedAnalytics.activities)
            ? storedAnalytics.activities.filter(item =>
                item &&
                typeof item.type === "string" &&
                typeof item.action === "string" &&
                typeof item.text === "string" &&
                typeof item.date === "string"
            ).slice(0, 30)
            : [];
    }
} catch (error) {
    libraryMessage.textContent =
        "Dashboard history could not be loaded; existing saved content is unchanged.";
}

if (!analyticsData.activities.length && savedContent.length) {
    analyticsData.activities = savedContent.slice(-30).map(item => ({
        type: item.type,
        action: "Saved",
        text: item.text,
        date: item.date
    })).reverse();
}

function persistAnalytics() {
    try {
        localStorage.setItem(analyticsStorageKey, JSON.stringify(analyticsData));
    } catch (error) {
        // Dashboard counters still update for this page view.
    }
}

function recordGeneratedContent(type, text) {
    const counter = `${type}s`;

    if (Object.prototype.hasOwnProperty.call(analyticsData, counter)) {
        analyticsData[counter]++;

        analyticsData.activities.unshift({
            type,
            action: "Generated",
            text,
            date: new Date().toISOString()
        });

        analyticsData.activities = analyticsData.activities.slice(0, 30);

        persistAnalytics();
        renderDashboard();
    }
}

function recordSavedActivity(type, text) {
    analyticsData.activities.unshift({
        type,
        action: "Saved",
        text,
        date: new Date().toISOString()
    });

    analyticsData.activities = analyticsData.activities.slice(0, 30);

    persistAnalytics();
    renderDashboard();
}

function renderDashboard() {
    document.getElementById("stat-quotes").textContent = analyticsData.quotes;
    document.getElementById("stat-scripts").textContent = analyticsData.scripts;
    document.getElementById("stat-captions").textContent = analyticsData.captions;
    document.getElementById("stat-saved").textContent = savedContent.length;

    const activityContainer = document.getElementById("dashboard-activities");
    activityContainer.replaceChildren();

    if (!analyticsData.activities.length) {
        const empty = document.createElement("p");
        empty.className = "dashboard-empty";
        empty.textContent =
            "No recent activity yet. Generate or save content to see it here.";

        activityContainer.appendChild(empty);
    } else {
        analyticsData.activities.slice(0, 5).forEach(activity => {
            const item = document.createElement("article");
            item.className = "dashboard-activity";

            const top = document.createElement("div");
            top.className = "dashboard-activity-top";

            const label = document.createElement("span");
            label.className = "dashboard-activity-type";
            label.textContent = `${activity.action} ${activity.type}`;

            const date = document.createElement("time");
            date.className = "dashboard-activity-date";

            const parsedDate = new Date(activity.date);

            date.textContent = Number.isNaN(parsedDate.getTime())
                ? "Date unavailable"
                : parsedDate.toLocaleString();

            date.dateTime = activity.date;

            const text = document.createElement("p");
            text.className = "dashboard-activity-text";
            text.textContent = activity.text;

            top.append(label, date);
            item.append(top, text);
            activityContainer.appendChild(item);
        });
    }

    const counts = {
        quote: savedContent.filter(item => item.type === "quote").length,
        script: savedContent.filter(item => item.type === "script").length,
        caption: savedContent.filter(item => item.type === "caption").length
    };

    const total = savedContent.length;

    document.getElementById("distribution-empty").hidden = total !== 0;

    Object.entries(counts).forEach(([type, count]) => {
        document.getElementById(`distribution-${type}-count`).textContent = count;

        document.getElementById(`distribution-${type}`).style.width =
            total ? `${count / total * 100}%` : "0%";
    });
}

function renderLibrary() {
    libraryList.replaceChildren();

    const visibleItems = activeLibraryFilter === "all"
        ? savedContent
        : savedContent.filter(item => item.type === activeLibraryFilter);

    if (!visibleItems.length) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "library-empty";

        emptyMessage.textContent = activeLibraryFilter === "all"
            ? "Your library is empty. Save a quote, script, or caption to keep it here."
            : `No saved ${activeLibraryFilter}s yet.`;

        libraryList.appendChild(emptyMessage);
        return;
    }

    visibleItems.slice().reverse().forEach(item => {
        const card = document.createElement("article");
        card.className = "library-card";

        const header = document.createElement("div");
        header.className = "library-card-header";

        const type = document.createElement("span");
        type.className = "library-card-type";
        type.textContent = item.type;

        const date = document.createElement("time");
        date.className = "library-card-date";

        const parsedDate = new Date(item.date);
        date.dateTime = item.date;

        date.textContent = Number.isNaN(parsedDate.getTime())
            ? "Date unavailable"
            : parsedDate.toLocaleString();

        header.append(type, date);

        const content = document.createElement("p");
        content.className = "library-card-content";
        content.textContent = item.text;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-content";
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", `Delete saved ${item.type}`);

        deleteButton.addEventListener("click", () => deleteLibraryItem(item.id));

        card.append(header, content, deleteButton);
        libraryList.appendChild(card);
    });
}

function saveToLibrary(type, rawText, messageElement) {
    const text = rawText.trim();

    if (!text) {
        messageElement.textContent = "There is no content to save yet.";
        return;
    }

    if (savedContent.some(item => item.type === type && item.text === text)) {
        messageElement.textContent = "This content is already in your library.";
        return;
    }

    const newItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        type,
        text,
        date: new Date().toISOString()
    };

    const updatedContent = [...savedContent, newItem];

    try {
        localStorage.setItem(libraryStorageKey, JSON.stringify(updatedContent));

        savedContent = updatedContent;

        renderLibrary();
        recordSavedActivity(type, text);

        messageElement.textContent =
            `${type[0].toUpperCase()}${type.slice(1)} saved to My Content Library.`;

        libraryMessage.textContent = "Content saved successfully.";
    } catch (error) {
        messageElement.textContent = "Could not save content in this browser.";
    }
}

function deleteLibraryItem(id) {
    const updatedContent = savedContent.filter(item => item.id !== id);

    try {
        localStorage.setItem(libraryStorageKey, JSON.stringify(updatedContent));

        savedContent = updatedContent;

        renderLibrary();
        renderDashboard();

        libraryMessage.textContent = "Content deleted from your library.";
    } catch (error) {
        libraryMessage.textContent = "Could not delete content in this browser.";
    }
}

document.getElementById("save-quote").addEventListener("click", () => {
    saveToLibrary(
        "quote",
        document.getElementById("quote").textContent,
        document.getElementById("message")
    );
});

document.getElementById("save-script").addEventListener("click", () => {
    const output = document.getElementById("script-output").textContent;

    saveToLibrary(
        "script",
        output === "Your video script will appear here." ? "" : output,
        document.getElementById("script-message")
    );
});

document.getElementById("save-caption").addEventListener("click", () => {
    saveToLibrary(
        "caption",
        captionOutput.textContent === "Your motivational caption will appear here."
            ? ""
            : captionOutput.textContent,
        captionMessage
    );
});

document.querySelectorAll(".library-filter").forEach(button => {
    button.addEventListener("click", () => {
        activeLibraryFilter = button.dataset.filter;

        document.querySelectorAll(".library-filter").forEach(filterButton => {
            const selected = filterButton === button;

            filterButton.classList.toggle("active", selected);
            filterButton.setAttribute("aria-pressed", String(selected));
        });

        renderLibrary();
    });
});

renderLibrary();
renderDashboard();

// MOTIVATIONAL VIDEO CREATOR

const creatorCanvas = document.getElementById("creator-canvas");
const creatorContext = creatorCanvas.getContext("2d");

const creatorText = document.getElementById("creator-text");
const creatorBackground = document.getElementById("creator-background");
const creatorSize = document.getElementById("creator-size");
const creatorColor = document.getElementById("creator-color");
const creatorAlignment = document.getElementById("creator-alignment");
const creatorMessage = document.getElementById("creator-message");
const creatorSizeValue = document.getElementById("creator-size-value");

let creatorAnimationFrame = null;
let creatorRecording = false;

const creatorBackgrounds = {
    midnight: {
        top: "#111827",
        bottom: "#3b4557",
        accent: "rgba(255,255,255,0.12)"
    },
    dawn: {
        top: "#f2b79c",
        bottom: "#794d70",
        accent: "rgba(255,255,255,0.2)"
    },
    ocean: {
        top: "#163c50",
        bottom: "#4f8c91",
        accent: "rgba(255,255,255,0.14)"
    },
    paper: {
        top: "#f5f1e8",
        bottom: "#ded6c8",
        accent: "rgba(80,65,45,0.1)"
    }
};

function drawCreatorFrame(progress = 1) {
    const context = creatorContext;
    const width = creatorCanvas.width;
    const height = creatorCanvas.height;

    const background =
        creatorBackgrounds[creatorBackground.value] ||
        creatorBackgrounds.midnight;

    const gradient = context.createLinearGradient(0, 0, width, height);

    gradient.addColorStop(0, background.top);
    gradient.addColorStop(1, background.bottom);

    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    context.fillStyle = background.accent;

    context.beginPath();
    context.arc(width * 0.85, height * 0.16, width * 0.34, 0, Math.PI * 2);
    context.fill();

    context.beginPath();
    context.arc(width * 0.05, height * 0.88, width * 0.28, 0, Math.PI * 2);
    context.fill();

    const text = creatorText.value.trim() || "Your message will appear here.";

    creatorCanvas.setAttribute(
        "aria-label",
        `Vertical video preview: ${text}`
    );

    const fontSize = Number(creatorSize.value);
    const padding = 58;
    const maxWidth = width - padding * 2;

    context.font = `600 ${fontSize}px Arial, sans-serif`;
    context.fillStyle = creatorColor.value;
    context.textAlign = creatorAlignment.value;
    context.textBaseline = "middle";

    const lines = [];

    text.split(/\s+/).forEach(word => {
        const current = lines.length ? lines[lines.length - 1] : "";
        const candidate = current ? `${current} ${word}` : word;

        if (current && context.measureText(candidate).width > maxWidth) {
            lines.push(word);
        } else if (lines.length) {
            lines[lines.length - 1] = candidate;
        } else {
            lines.push(candidate);
        }
    });

    const lineHeight = fontSize * 1.35;
    const blockHeight = lines.length * lineHeight;
    const centerY = height / 2 + (1 - Math.min(progress, 1)) * 45;
    const startY = centerY - blockHeight / 2 + lineHeight / 2;
    const alpha = Math.min(1, Math.max(0, progress * 2.5));

    context.globalAlpha = alpha;

    const x = creatorAlignment.value === "left"
        ? padding
        : creatorAlignment.value === "right"
            ? width - padding
            : width / 2;

    lines.forEach((line, index) => {
        context.fillText(line, x, startY + index * lineHeight, maxWidth);
    });

    context.globalAlpha = 1;
}

function animateCreatorPreview(duration = 2400, onComplete) {
    if (creatorAnimationFrame) {
        cancelAnimationFrame(creatorAnimationFrame);
    }

    const startedAt = performance.now();

    function frame(now) {
        const progress = Math.min(1, (now - startedAt) / duration);

        drawCreatorFrame(progress);

        if (progress < 1) {
            creatorAnimationFrame = requestAnimationFrame(frame);
        } else {
            creatorAnimationFrame = null;

            if (onComplete) onComplete();
        }
    }

    creatorAnimationFrame = requestAnimationFrame(frame);
}

function refreshCreatorPreview() {
    if (creatorAnimationFrame) {
        cancelAnimationFrame(creatorAnimationFrame);
        creatorAnimationFrame = null;
    }

    drawCreatorFrame();
}

[creatorText, creatorBackground, creatorSize, creatorColor, creatorAlignment]
    .forEach(control => {
        control.addEventListener("input", refreshCreatorPreview);
        control.addEventListener("change", refreshCreatorPreview);
    });

creatorSize.addEventListener("input", () => {
    creatorSizeValue.textContent = `${creatorSize.value} px`;
});

document.getElementById("play-preview").addEventListener("click", () => {
    creatorMessage.textContent = "Playing your animated preview...";

    animateCreatorPreview(2400, () => {
        creatorMessage.textContent =
            "Preview complete. Edit your message or play it again.";
    });
});

document.getElementById("download-video").addEventListener("click", () => {
    if (creatorRecording) {
        creatorMessage.textContent =
            "Your video is being created. Please wait.";
        return;
    }

    if (!window.MediaRecorder || !creatorCanvas.captureStream) {
        creatorMessage.textContent =
            "Video export is not supported in this browser. No video was downloaded.";
        return;
    }

    const supportedTypes = [
        "video/mp4;codecs=avc1.42E01E",
        "video/mp4",
        "video/webm;codecs=vp9",
        "video/webm;codecs=vp8",
        "video/webm"
    ];

    const mimeType = supportedTypes.find(type =>
        typeof MediaRecorder.isTypeSupported !== "function" ||
        MediaRecorder.isTypeSupported(type)
    );

    if (!mimeType) {
        creatorMessage.textContent =
            "This browser cannot export a supported MP4 or WebM video. No video was downloaded.";
        return;
    }

    const isMp4 = mimeType.startsWith("video/mp4");

    creatorMessage.textContent = isMp4
        ? "Creating your MP4 video..."
        : "MP4 export is unavailable here. Creating a playable WebM video instead...";

    let stream;

    try {
        stream = creatorCanvas.captureStream(30);

        const recorder = new MediaRecorder(stream, { mimeType });
        const chunks = [];

        creatorRecording = true;

        recorder.addEventListener("dataavailable", event => {
            if (event.data && event.data.size > 0) {
                chunks.push(event.data);
            }
        });

        recorder.addEventListener("error", () => {
            creatorRecording = false;
            stream.getTracks().forEach(track => track.stop());

            creatorMessage.textContent =
                "Video export failed in this browser. No video was downloaded.";
        }, { once: true });

        recorder.addEventListener("stop", () => {
            creatorRecording = false;
            stream.getTracks().forEach(track => track.stop());

            if (!chunks.length) {
                creatorMessage.textContent =
                    "Video export produced no video data. No download was started.";
                return;
            }

            const blob = new Blob(chunks, {
                type: recorder.mimeType || mimeType
            });

            if (!blob.size) {
                creatorMessage.textContent =
                    "Video export failed. No video was downloaded.";
                return;
            }

            const extension = isMp4 ? "mp4" : "webm";
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `motivision-video.${extension}`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

            creatorMessage.textContent = isMp4
                ? "Your playable MP4 video was downloaded."
                : "MP4 export is unavailable; your playable WebM video was downloaded.";
        }, { once: true });

        animateCreatorPreview(2400);

        recorder.start();

        setTimeout(() => {
            if (recorder.state === "recording") {
                recorder.stop();
            }
        }, 6000);

    } catch (error) {
        creatorRecording = false;

        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }

        creatorMessage.textContent =
            "Could not export a video in this browser. No video was downloaded.";
    }
});

refreshCreatorPreview();

// SETTINGS AND PERSONALIZATION

const preferencesStorageKey = "motivision-user-preferences";

const settingsMessage = document.getElementById("settings-message");
const displayNameInput = document.getElementById("display-name");
const fontSizeSetting = document.getElementById("font-size-setting");

let userPreferences = {
    theme: "light",
    accent: "black",
    displayName: "",
    fontSize: "medium"
};

function applyPreferences() {
    document.body.dataset.theme = userPreferences.theme;
    document.body.dataset.accent = userPreferences.accent;
    document.body.dataset.fontSize = userPreferences.fontSize;

    displayNameInput.value = userPreferences.displayName;
    fontSizeSetting.value = userPreferences.fontSize;

    document.querySelectorAll(".mode-choice").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            String(button.dataset.mode === userPreferences.theme)
        );
    });

    document.querySelectorAll(".accent-choice").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            String(button.dataset.accent === userPreferences.accent)
        );
    });

    const welcome = document.getElementById("dashboard-welcome");
    const displayName = userPreferences.displayName.trim();

    welcome.textContent = displayName
        ? `Welcome, ${displayName}. Your creative activity and saved content, all in one overview.`
        : "Your creative activity and saved content, all in one overview.";
}

function savePreferences() {
    try {
        localStorage.setItem(
            preferencesStorageKey,
            JSON.stringify(userPreferences)
        );

        settingsMessage.textContent = "Settings saved on this device.";
    } catch (error) {
        settingsMessage.textContent =
            "Settings apply for this visit but could not be saved in this browser.";
    }
}

try {
    const storedPreferences = JSON.parse(
        localStorage.getItem(preferencesStorageKey) || "null"
    );

    if (storedPreferences && typeof storedPreferences === "object") {
        if (["light", "dark"].includes(storedPreferences.theme)) {
            userPreferences.theme = storedPreferences.theme;
        }

        if (["black", "blue", "purple", "green"].includes(storedPreferences.accent)) {
            userPreferences.accent = storedPreferences.accent;
        }

        if (typeof storedPreferences.displayName === "string") {
            userPreferences.displayName = storedPreferences.displayName.slice(0, 40);
        }

        if (["small", "medium", "large"].includes(storedPreferences.fontSize)) {
            userPreferences.fontSize = storedPreferences.fontSize;
        }
    }
} catch (error) {
    settingsMessage.textContent =
        "Saved settings could not be read; default preferences are active.";
}

applyPreferences();

document.querySelectorAll(".mode-choice").forEach(button => {
    button.addEventListener("click", () => {
        userPreferences.theme = button.dataset.mode;

        applyPreferences();
        savePreferences();
    });
});

document.querySelectorAll(".accent-choice").forEach(button => {
    button.addEventListener("click", () => {
        userPreferences.accent = button.dataset.accent;

        applyPreferences();
        savePreferences();
    });
});

displayNameInput.addEventListener("input", () => {
    userPreferences.displayName = displayNameInput.value.slice(0, 40);

    const displayName = userPreferences.displayName.trim();

    document.getElementById("dashboard-welcome").textContent = displayName
        ? `Welcome, ${displayName}. Your creative activity and saved content, all in one overview.`
        : "Your creative activity and saved content, all in one overview.";

    savePreferences();
});

displayNameInput.addEventListener("blur", () => {
    userPreferences.displayName =
        displayNameInput.value.trim().slice(0, 40);

    displayNameInput.value = userPreferences.displayName;

    applyPreferences();
    savePreferences();
});

fontSizeSetting.addEventListener("change", () => {
    userPreferences.fontSize = fontSizeSetting.value;

    applyPreferences();
    savePreferences();
});

document.getElementById("reset-settings").addEventListener("click", () => {
    userPreferences = {
        theme: "light",
        accent: "black",
        displayName: "",
        fontSize: "medium"
    };

    applyPreferences();

    try {
        localStorage.removeItem(preferencesStorageKey);

        settingsMessage.textContent =
            "Settings restored to defaults. Your saved content is unchanged.";
    } catch (error) {
        settingsMessage.textContent =
            "Default settings applied. Saved content is unchanged.";
    }
});
