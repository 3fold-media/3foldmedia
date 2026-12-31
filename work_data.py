"""Concept projects shown on the Work page. They are our own ideas, not client work."""

CONCEPTS = [
    {
        "slug": "keyo",
        "title": "KEYO",
        "category": "Branding & Design",
        "description": "A car rental brand for Dubai in bold yellow and black, with a steering wheel hidden in its logo.",
        "image": "Assets/Images/Work/keyo.webp",
        "reel": "KEYO car rental ad",
        "alt": "Yellow KEYO poster with a yellow car and the words Dubai is better with keys",
    },
    {
        "slug": "revolt",
        "title": "Revolt Fitness",
        "category": "Social Media Management",
        "description": "A gym brand in teal and coral, with a logo built from dumbbells and an Instagram page to match.",
        "image": "Assets/Images/Work/revolt.webp",
        "reel": "Revolt Fitness gym ad",
        "alt": "Revolt Fitness logo on a gym wall above an athlete tying a shoe",
    },
    {
        "slug": "niwa",
        "title": "Niwa Properties",
        "category": "Branding & Design",
        "description": "A calm green identity for a Dubai real estate brand, from the skyline logo to the door hanger.",
        "image": "Assets/Images/Work/niwa.webp",
        "reel": "Niwa Properties home tour",
        "alt": "Niwa door hanger on a door handle with the words Your landlord has enough keys, this one is yours",
    },
    {
        "slug": "kite",
        "title": "Kite Coffee",
        "category": "Branding & Design",
        "description": "A coffee brand in burnt orange and cream, from the cups and bags to the cafe sign.",
        "image": "Assets/Images/Work/kite.webp",
        "reel": "Kite Coffee Instagram page",
        "alt": "Orange and cream Kite Coffee bag and paper cup with a bowl of coffee beans",
    },
    {
        "slug": "nova",
        "title": "Nova Finance",
        "category": "Web Development",
        "description": "A calm money app in emerald and gold, with a website, a phone app and bank cards.",
        "image": "Assets/Images/Work/nova.webp",
        "alt": "Gold Nova poster with a phone app and the words Your money, one tap away",
    },
    {
        "slug": "zill",
        "title": "ZILL",
        "category": "Creative & Content Production",
        "description": "An oud perfume named after the Arabic word for shadow, with a 3D bottle, posters and short films.",
        "image": "Assets/Images/Work/zill.webp",
        "reel": "ZILL perfume website film",
        "alt": "Amber ZILL perfume bottle in warm light with the words It stays after you leave",
    },
]


# The sideways slides on the home page ("Selected work"), in order.
# Pictures: static/Assets/Images/Selected/<slug>.webp, -post.webp, -instagram.webp
# "colors" are panel, text and page background; "focus" is where the picture is cropped.
SELECTED = [
    {
        "slug": "keyo",
        "title": "KEYO",
        "text": "Car rental concept: name, logo and posts.",
        "alt": "Yellow car in front of the word KEYS",
        "panel": "#ffc629", "ink": "#15120a", "back": "56,40,2",
        "focus": "50% 78%",
    },
    {
        "slug": "revolt",
        "title": "Revolt Fitness",
        "text": "Gym concept: logo, posters and an Instagram page.",
        "alt": "Revolt Fitness logo on a gym wall above an athlete tying a shoe",
        "panel": "#034158", "ink": "#d4f0fe", "back": "2,42,58",
        "focus": "50% 34%",
    },
    {
        "slug": "niwa",
        "title": "Niwa Properties",
        "text": "Real estate concept: logo, posts and a home tour video.",
        "alt": "Niwa door hanger on a white door with a brass key",
        "panel": "#0d3b2e", "ink": "#edf2ea", "back": "7,38,29",
        "focus": "50% 45%",
    },
    {
        "slug": "kite",
        "title": "Kite Coffee",
        "text": "Coffee concept: cups, bags and the cafe sign.",
        "alt": "Kite Coffee bag and paper cup in orange and cream",
        "panel": "#c2501c", "ink": "#fff3e4", "back": "66,25,8",
        "focus": "64% 60%",
    },
    {
        "slug": "nova",
        "title": "Nova Finance",
        "text": "Money app concept: website, phone app and bank cards.",
        "alt": "Nova Finance website on a laptop beside a green bank card",
        "panel": "#04553c", "ink": "#f6ead2", "back": "3,44,32",
        "focus": "16% 50%",
    },
]
