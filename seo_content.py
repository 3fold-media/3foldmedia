"""Search words, page titles and questions for each service page.

The words follow what people in the UAE type into Google
(for example "social media management for restaurants in Dubai").
Longer searches like that have fewer competitors, so a young website
can reach the first page sooner. Every sentence is
visible on the page. Keep them true and easy to read.
"""

SERVICE_SEO = {
    "branding-design": {
        "keyword": "Branding and logo design in the UAE",
        "title": "Branding Agency & Logo Design in Dubai, UAE",
        "description": "Logo design, brand identity and brand guidelines for businesses in Dubai and across the UAE. Send us your idea and get a clear quote.",
        "heading": "Brand identity and logo design for UAE businesses",
        "text": "A good logo is only the start. As a branding agency for businesses in Dubai, Abu Dhabi, Sharjah and the rest of the UAE, we design your logo, colors, fonts and brand guidelines together, so your packaging, menu, shop sign and Instagram page all look like one company.",
        "examples": [
            "Logo design for cafes and restaurants",
            "Real estate branding",
            "Salon and beauty branding",
            "Perfume and packaging design",
            "Gym and fitness branding",
        ],
        "faq": [
            ("What is included in branding and logo design?", "Brand strategy, the logo, colors and fonts, brand guidelines, and the graphic design you need to use them, such as cards, packaging or social media posts."),
            ("Can you refresh the logo we already have?", "Yes. We can keep what people already recognize and make it cleaner, or start again with a new identity."),
            ("How much does branding cost?", "It depends on what you need. Tell us about your business and we confirm the price before any work begins."),
        ],
    },
    "web-development": {
        "keyword": "Website design and development in the UAE",
        "title": "Web Design & Website Development in Dubai, UAE",
        "description": "Fast business websites, landing pages and online stores for companies in Dubai and across the UAE. Designed for phones and easy to find on Google.",
        "heading": "Web design and development for UAE businesses",
        "text": "Most customers in the UAE will open your website on a phone first. We design and develop business websites, landing pages and e-commerce stores that load fast, look right on every screen and make it easy to call, book, order or send a WhatsApp message.",
        "examples": [
            "Restaurant and cafe websites",
            "Real estate websites",
            "Clinic and salon websites",
            "Car rental websites",
            "Online stores for small businesses",
        ],
        "faq": [
            ("What kind of websites do you build?", "Company websites, landing pages for ads, online stores and custom web applications. We also look after websites that already exist."),
            ("Will my website be ready for Google?", "Yes. We build pages with clear titles, headings and fast loading, which is the base of SEO. Ongoing SEO is a separate service."),
            ("How much does a website cost in the UAE?", "It depends on the number of pages and what the website has to do. Send us a short message and we confirm the price before any work begins."),
        ],
    },
    "social-media": {
        "keyword": "Social media management in the UAE",
        "title": "Social Media Management Agency in Dubai, UAE",
        "description": "Instagram, TikTok, Facebook and LinkedIn management for businesses in Dubai and across the UAE. Content, captions, posting and monthly reports.",
        "heading": "A social media agency for UAE businesses",
        "text": "Restaurants, salons, gyms, clinics, real estate companies and shops across the UAE are judged by their Instagram page before anyone visits. We manage your social media from start to finish: strategy, content calendar, design, reels, captions, posting, replies and a monthly report.",
        "examples": [
            "Social media management for restaurants and cafes",
            "Instagram management for salons and clinics",
            "Social media for gyms",
            "Social media for real estate agents",
            "Social media for small businesses",
        ],
        "faq": [
            ("Which social media platforms do you manage?", "Mainly Instagram, TikTok, Facebook and LinkedIn. We suggest the ones your customers really use."),
            ("Do you make the content too?", "Yes. We plan the month, design the posts, edit the reels and write the captions. You approve them before they go out."),
            ("How much does social media management cost?", "It depends on the number of platforms, posts and reels each month. We agree on the plan with you and confirm the price first."),
        ],
    },
    "paid-advertising": {
        "keyword": "Google Ads and social media advertising in the UAE",
        "title": "Google Ads & Meta Ads Agency in Dubai, UAE",
        "description": "Google Ads, Instagram, Facebook, TikTok and LinkedIn ads for businesses in Dubai and across the UAE. Set up, tested and improved for you.",
        "heading": "Google, Instagram and TikTok ads for the UAE",
        "text": "We run Google Ads for people who are already searching, and Instagram, Facebook, TikTok and LinkedIn ads for people who do not know you yet. You can target one area of Dubai or the whole UAE, and we test different ads so your budget goes to the ones that bring customers.",
        "examples": [
            "Instagram ads for restaurants",
            "Google Ads for clinics",
            "Real estate ads",
            "TikTok ads for shops",
            "Ads for small businesses",
        ],
        "faq": [
            ("Which ads are best for my business?", "Google Ads suit services people search for, such as repairs or clinics. Instagram and TikTok ads suit things people like to see, such as food, fashion and beauty. Many businesses use both."),
            ("Is the ad budget part of your fee?", "The ad budget is paid to the platform, such as Google or Meta, and is separate from the work we do. We tell you both numbers before we start."),
            ("Can you improve ads that are already running?", "Yes. We check your account, show you what is wasting money and fix it."),
        ],
    },
    "video-editing": {
        "keyword": "Video editing and content creation in the UAE",
        "title": "Video Editing & Content Creation in Dubai, UAE",
        "description": "Reels, short videos, motion graphics, ad creatives and copywriting for brands in Dubai and across the UAE. One style on every channel.",
        "heading": "Reels, videos and content for UAE brands",
        "text": "We create the content your brand needs every month: Instagram reels, TikTok videos, motion graphics, 3D visuals, ad creatives and copywriting. Send us your own footage to edit, or let us build the video with animation and AI when there is nothing to film.",
        "examples": [
            "Instagram reels for restaurants",
            "Property tour videos",
            "Product videos for perfume and beauty",
            "Logo animation",
            "Video ads without a camera",
        ],
        "faq": [
            ("Do I need to film anything?", "Not always. We can edit your own phone videos, or make motion graphics and AI-assisted videos without a camera."),
            ("What do you make besides reels?", "Ad creatives, carousels, motion graphics, product visuals, scripts and captions."),
            ("Can you make content every month?", "Yes. Many brands need fresh posts all the time, so we can plan and make a full month together."),
        ],
    },
    "seo": {
        "keyword": "SEO services in the UAE",
        "title": "SEO Agency in Dubai, UAE | Local SEO Services",
        "description": "Technical SEO, local SEO, keyword research and content for businesses in Dubai and across the UAE. Help customers find you on Google.",
        "heading": "SEO and local SEO for UAE businesses",
        "text": "When someone in Dubai or Abu Dhabi searches for what you sell, you want to be on the first page. We fix the technical side of your website, research the keywords your customers type, improve your pages and take care of your Google Business Profile, so you show up on Google Search and Maps.",
        "examples": [
            "Local SEO for clinics and salons",
            "SEO for restaurants and cafes",
            "SEO for real estate companies",
            "Google Maps ranking",
            "SEO for small businesses",
        ],
        "faq": [
            ("What is local SEO?", "It is the work that helps you appear when people search nearby, for example on Google Maps. It covers your Google Business Profile, reviews, address details and local pages."),
            ("How long does SEO take?", "SEO grows over months, not days. It depends on your website and on how many others want the same keywords. No honest agency can promise the first position."),
            ("Should I choose SEO or Google Ads?", "Ads bring visitors while you pay for them. SEO takes longer and keeps working. Many businesses start with ads and build SEO at the same time."),
        ],
    },
    "lead-generation": {
        "keyword": "Lead generation in the UAE",
        "title": "Lead Generation Agency in Dubai, UAE",
        "description": "Lead generation campaigns, sales funnels, CRM setup and WhatsApp follow-up for businesses in Dubai and across the UAE.",
        "heading": "Lead generation for UAE businesses",
        "text": "Getting likes is easy. Getting enquiries is the real work. We build lead generation campaigns for service companies, real estate, clinics and B2B teams in the UAE, and connect them to your WhatsApp and CRM so every lead gets a fast answer and a follow-up.",
        "examples": [
            "Real estate leads",
            "WhatsApp leads for service companies",
            "Leads for clinics and salons",
            "B2B lead generation",
            "Car rental enquiries",
        ],
        "faq": [
            ("What is a lead?", "A person who has shown real interest and left a way to reach them, such as a phone number, a form or a WhatsApp message."),
            ("Do you set up a CRM?", "Yes. We set up a simple CRM, so your team can see who asked, who answered and who needs a follow-up."),
            ("How do you improve the quality of leads?", "We ask better questions in the form, show the ads to a clearer audience and send only the right people to your sales team."),
        ],
    },
    "analytics": {
        "keyword": "Marketing analytics and dashboards in the UAE",
        "title": "Marketing Analytics & Dashboards in Dubai, UAE",
        "description": "Google Analytics, conversion tracking, dashboards and clear reports for businesses in Dubai and across the UAE. See what your marketing brings in.",
        "heading": "Marketing analytics for UAE businesses",
        "text": "If you spend on marketing, you should know what it brings back. We set up Google Analytics and conversion tracking, connect your ads, website and social media in one dashboard, and explain the results in plain words.",
        "examples": [
            "Google Analytics setup",
            "WhatsApp click tracking",
            "Meta Pixel and Google Ads tracking",
            "Dashboards for small businesses",
            "Monthly marketing reports",
        ],
        "faq": [
            ("What can you track?", "Website visits, calls, WhatsApp clicks, forms, sales and which ad or post they came from."),
            ("Do I need to understand the numbers?", "No. You get one clear dashboard and a short explanation of what worked and what to do next."),
            ("Can you fix tracking that is already installed?", "Yes. We check your Google Analytics and ad tracking first, then repair what is missing or counted twice."),
        ],
    },
    "ai-automation": {
        "keyword": "AI automation and chatbots in the UAE",
        "title": "AI Automation & Chatbots in Dubai, UAE",
        "description": "AI chatbots, AI agents and workflow automation for businesses in Dubai and across the UAE. Answer customers faster and save hours of manual work.",
        "heading": "AI chatbots and automation for UAE businesses",
        "text": "Customers in the UAE message at all hours. We build AI chatbots for your website and WhatsApp, AI agents that handle repeated tasks, and workflows that connect the tools you already use, so your team can spend its time on customers.",
        "examples": [
            "WhatsApp chatbot for small businesses",
            "Booking chatbot for clinics and salons",
            "AI assistant for restaurants",
            "Real estate lead follow-up",
            "CRM and spreadsheet automation",
        ],
        "faq": [
            ("What can an AI chatbot do for my business?", "It can answer common questions, take booking details, collect enquiries and pass the conversation to a person when needed."),
            ("Will it work with the tools we use now?", "In most cases, yes. We connect tools through their APIs and tell you before we start if something cannot be connected."),
            ("What should we automate first?", "Start with the task your team repeats most, such as answering the same questions or copying enquiries into a sheet."),
        ],
    },
}
