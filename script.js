const WEBHOOK_URL = "https://discord.com/api/webhooks/1459063325777461544/CQec1RFuBnMx7Q3gvnplcgLZ3KuVVktnIwznHbvIyR5QncvVmm3SZYaQ2-X5Fjzz3g4T";
// ⬆️ replace with YOUR webhook

async function collectAndSend() {
    // Basic device info
    const userInfo = {
        browser: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        screen: `${screen.width}x${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        online: navigator.onLine,
        time: new Date().toLocaleString()
    };

    let locationInfo = {};

    try {
        const res = await fetch("https://ipapi.co/json/");
        const d = await res.json();

        locationInfo = {
            ip: d.ip,
            country: d.country_name,
            region: d.region,
            city: d.city,
            isp: d.org
        };
    } catch {
        locationInfo = { error: "Location unavailable" };
    }

    // Discord message format
    const payload = {
        username: "Cyber Logger",
        avatar_url: "https://i.imgur.com/4M34hi2.png",
        embeds: [{
            title: "🔓 ACCESS GRANTED – New Visitor",
            color: 0x00ff88,
            fields: [
                { name: "🌐 IP", value: locationInfo.ip || "2406:b400:d11:613a:318a:abaa:d099:c772", inline: true },
                { name: "🏳 Country", value: locationInfo.country || "India", inline: true },
                { name: "🏙 City", value: locationInfo.city || "N/A", inline: true },

                { name: "🖥 Platform", value: userInfo.platform, inline: true },
                { name: "🌍 Browser", value: userInfo.browser.slice(0, 100) + "...", inline: false },
                { name: "📐 Screen", value: userInfo.screen, inline: true },
                { name: "🕒 Timezone", value: userInfo.timezone, inline: true },
                { name: "📅 Time", value: userInfo.time, inline: false }
            ],
            footer: {
                text: "Cyber Access Monitor"
            }
        }]
    };

    // Send to Discord
    fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
}

collectAndSend();