function generateAll() {
    const topic = document.getElementById("topicInput").value.trim();
    if (!topic) {
        alert("Please enter a video topic first!");
        return;
    }

    const cleanTag = topic.replace(/[^a-zA-Z0-9]/g, "");

    // 1. Viral Titles
    const titles = [
        `The Untold Truth About ${topic} (Must Watch!)`,
        `7 Shocking Facts About ${topic} Nobody Tells You`,
        `How ${topic} Will Change Everything in 2026`,
        `Stop Doing This With ${topic}! (Complete Guide)`,
        `Why Everyone Is Talking About ${topic} Right Now`
    ];

    const titlesList = document.getElementById("titlesList");
    titlesList.innerHTML = titles.map(t => `<li>${t}</li>`).join("");

    // 2. Hashtags
    const hashtags = `#${cleanTag} #${cleanTag}Tips #ViralVideo #Trending2026 #YouTubeGrowth #MustWatch #Facts #CreatorBoost`;
    document.getElementById("hashtagsText").innerText = hashtags;

    // 3. Thumbnail Ideas
    const thumbs = [
        `"DON'T MISS THIS!" (With shocked face)`,
        `"THE REAL TRUTH!" (Bold Red & Yellow text)`,
        `"100% EXPOSED" (High contrast arrow)`
    ];
    document.getElementById("thumbnailList").innerHTML = thumbs.map(th => `<li>${th}</li>`).join("");

    // 4. AI Script Prompt
    const prompt = `Write an engaging, high-retention 60-second YouTube video script about "${topic}". Start with a shocking 3-second hook so viewers don't scroll away, keep the language simple and exciting, include 3 surprising facts, and end with a strong call-to-action to subscribe.`;
    document.getElementById("promptText").innerText = prompt;

    // Show results
    document.getElementById("results").classList.remove("hidden");
}

function copyText(elementId) {
    const text = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert("Copied to clipboard! ✅");
    });
}
