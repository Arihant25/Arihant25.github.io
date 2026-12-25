export interface Project {
	name: string;
	codeUrl?: string;
	deployedUrl?: string;
	coverImage: string;
	screenshots?: string[];
	description: string;
	shortDescription: string;
	year: number;
	technologies?: string[];
	slug: string;
}

export const projects: Project[] = [
	{
		name: 'Souvenir',
		deployedUrl: 'https://souvenirlang.com',
		coverImage: '/projects/souvenir/souvenir-1.png',
		screenshots: [
			'/projects/souvenir/souvenir-2.png',
			'/projects/souvenir/souvenir-3.png',
			'/projects/souvenir/souvenir-4.png',
			'/projects/souvenir/souvenir-5.png',
			'/projects/souvenir/souvenir-6.png'
		],
		description:
			"My parents are learning German and needed something to help them prepare for their B1 exam, so I made them an app for it. Souvenir is the public version. It starts from the alphabet and goes up to B2, and I later added French to it.\n\nEach unit has a dialogue, some new words, and a grammar rule with exercises. It uses spaced repetition, so the words you get wrong come back sooner. You can tap any word in a dialogue to see what it means. German also has mock exams and a podcast. If you don't know your level, there is a short test that tells you where to start. You can learn both languages at once and switch between them from the home page of the app. It has a modern look and a classic one that is made like a website from 2010.\n\nIt's a PWA, so it can be installed on a phone, and the lessons work offline. Progress is stored in the browser, and an account is only needed to use it on more than one device. There is also a coach that corrects your writing using AI, but you have to add your own free key from Google AI Studio or OpenRouter for that.",
		shortDescription:
			'A web app for learning German and French',
		year: 2026,
		technologies: ['TypeScript', 'React', 'Vite', 'PWA', 'Cloudflare Workers', 'D1'],
		slug: 'souvenir'
	},
	{
		name: 'cc-gui',
		codeUrl: 'https://github.com/Arihant25/cc-gui',
		deployedUrl: 'https://arihant25.github.io/cc-gui/',
		coverImage: '/projects/cc-gui/cover.png',
		screenshots: [
			'/projects/cc-gui/1.png',
			'/projects/cc-gui/2.png',
			'/projects/cc-gui/3.png',
			'/projects/cc-gui/4.png'
		],
		description:
			"One day I had to send my laptop away for repairs and found myself with just my phone. Claude Code runs fine in Termux, but working in a terminal on a six-inch screen got old fast, so I started turning it into a proper app. Everything, from the first line of code to the website and the demo video, was built on that phone, a Pixel 6a.\n\ncc-gui is a web app you install from Chrome. It talks to a small Node server in Termux that drives Claude Code through the Agent SDK. You can pick any folder on the phone, approve edits with the diff in front of you, keep an eye on your usage limits, and watch the phone's screen live while Claude taps through apps over adb. Nothing runs on another machine.",
		shortDescription: 'A Claude Code app for Android that runs entirely on the phone, through Termux',
		year: 2026,
		technologies: ['JavaScript', 'Preact', 'Node.js', 'Claude Agent SDK', 'Termux', 'adb'],
		slug: 'cc-gui'
	},
	{
		name: 'Timer Dock',
		codeUrl: 'https://github.com/Arihant25/timer-dock',
		deployedUrl: 'https://apps.microsoft.com/detail/9P396CLBTXWM',
		coverImage: '/projects/timer-dock/timer-dock-1.png',
		screenshots: [
			'/projects/timer-dock/timer-dock-2.png',
			'/projects/timer-dock/timer-dock-3.png',
			'/projects/timer-dock/timer-dock-4.png'
		],
		description:
			"I was studying for an end-semester exam and using the Clock app on Windows 11 to time myself. I had to keep it as an always open overlay on my screen to see the time, but then I realised I could just put it on my PowerToys Dock. Surprisingly I didn't find any other PowerToys extensions which could do this, so I made one myself.",
		shortDescription: 'A PowerToys extension that puts a timer and stopwatch on the Command Palette Dock',
		year: 2026,
		technologies: ['C#', '.NET', 'WinRT', 'PowerToys', 'MSIX'],
		slug: 'timer-dock'
	},
	{
		name: 'Custom Dock Text',
		codeUrl: 'https://github.com/Arihant25/custom-dock-text',
		deployedUrl: 'https://apps.microsoft.com/detail/9P4DH4N33GLQ',
		coverImage: '/projects/custom-dock-text/custom-dock-text-1.png',
		screenshots: [
			'/projects/custom-dock-text/custom-dock-text-2.png',
			'/projects/custom-dock-text/custom-dock-text-3.png'
		],
		description:
			'I wanted to set custom text on my Command Palette Dock as a quick way to remember things throughout the day, so I made this.',
		shortDescription: 'A PowerToys extension that puts your own text on the Command Palette Dock',
		year: 2026,
		technologies: ['C#', '.NET', 'WinRT', 'PowerToys', 'MSIX'],
		slug: 'custom-dock-text'
	},
	{
		name: 'Note Names for MuseScore',
		codeUrl: 'https://github.com/Arihant25/musescore-note-names',
		deployedUrl: 'https://arihant25.github.io/musescore-note-names/',
		coverImage: '/projects/note-names-for-musescore/note-names-1.png',
		screenshots: [
			'/projects/note-names-for-musescore/note-names-2.png',
			'/projects/note-names-for-musescore/note-names-3.png',
			'/projects/note-names-for-musescore/note-names-4.png'
		],
		description:
			'I used the Note Names Plugin on MuseScore to help sightread notation quickly, but decided to skip the app and directly use the MuseScore website with this extension.',
		shortDescription: 'A Chrome extension that shows note names on musescore.com sheet music',
		year: 2026,
		technologies: ['JavaScript', 'Chrome Extension', 'SVG'],
		slug: 'note-names-for-musescore'
	},
	{
		name: 'Usage Dock',
		codeUrl: 'https://github.com/Arihant25/usage-dock',
		deployedUrl: 'https://apps.microsoft.com/detail/9NR3VBPN0XNM',
		coverImage: '/projects/usage-dock/cover.png',
		screenshots: ['/projects/usage-dock/dock.png', '/projects/usage-dock/flyout.png'],
		description:
			"I kept running into my Claude Code usage limits in the middle of work. Checking `/usage` every few minutes got annoying, so I wanted a way to see how much I had left without having to stop what I was doing.\n\nI was already using the Dock in PowerToys Command Palette, a small bar at the top of the screen that shows CPU, GPU and network usage. I decided to make an extension that shows my Claude Code 5-hour and weekly usage limits alongside them.\n\nThe extension displays each limit as a small ring that fills up as usage increases. It turns amber at 80% and red at 95%. Clicking on it shows the usage for both windows, along with their exact reset times.\n\nIt doesn't need access to your Claude login or make any API calls. Claude Code already exposes usage information through its status line. The extension adds a small bridge in front of your existing status line to capture these numbers and pass them to the Dock. Your original status line continues to work as before.",
		shortDescription:
			'A PowerToys Command Palette extension that shows your Claude Code 5-hour and weekly limits in the Dock',
		year: 2026,
		technologies: ['C#', '.NET', 'WinRT', 'PowerToys', 'MSIX'],
		slug: 'usage-dock'
	},
	{
		name: 'Is It Down',
		codeUrl: 'https://github.com/Arihant25/is-it-down',
		deployedUrl: 'https://arihant25.github.io/is-it-down/',
		coverImage: '/projects/is-it-down/is-it-down-1.png',
		screenshots: ['/projects/is-it-down/is-it-down-2.png', '/projects/is-it-down/is-it-down-3.png'],
		description:
			"I wanted a simple way to check whether the IIITH network was having problems, instead of having to ask around whenever the internet stopped working. Is It Down tracks the status of the IIITH LAN, including network availability, speed and outage history. It gives students a place to check whether the problem is with their own connection or something affecting the wider network.",
		shortDescription: 'Live status, speed and outage history of the IIIT Hyderabad LAN',
		year: 2026,
		technologies: ['JavaScript', 'HTML', 'Python', 'Raspberry Pi'],
		slug: 'is-it-down'
	},
	{
		name: 'Boli',
		codeUrl: 'https://github.com/Arihant25/boli',
		deployedUrl: 'https://arihant25.github.io/boli/',
		coverImage: '/projects/boli/boli-1.png',
		screenshots: [
			'/projects/boli/boli-2.png',
			'/projects/boli/boli-3.png',
			'/projects/boli/boli-4.png',
			'/projects/boli/boli-5.png'
		],
		description:
			"I have always wanted to learn to read and write my native language, Odia, but could never get into it. So I made a gamified teaching website that teaches Odia, Punjabi and Telugu alphabets with sounds. The last two were requests from friends.\n\nIt introduces the letters and vowel signs a few at a time, ties each one to a sound you already know, and then has you read them back. Once you know enough letters, reading lessons unlock and you start sounding out real words. Under the hood it uses spaced repetition, so the letters you keep getting wrong come back sooner and more often, and the ones you know drift further apart. Every letter and word has its pronunciation bundled in, so audio works offline. Everything is stored on your own device, so there is no account and nothing is sent anywhere.",
		shortDescription:
			'A gamified site that teaches you to read Odia, Telugu and Punjabi if you already speak them',
		year: 2026,
		technologies: ['Vanilla JS', 'HTML', 'CSS', 'Service Worker'],
		slug: 'boli'
	},
	{
		name: 'Chargle',
		codeUrl: 'https://github.com/Arihant25/Chargle',
		deployedUrl: 'https://arihant25.github.io/Chargle/',
		coverImage: '/projects/chargle/chargle-1.png',
		screenshots: [
			'/projects/chargle/chargle-2.png',
			'/projects/chargle/chargle-3.png',
			'/projects/chargle/chargle-4.png'
		],
		description:
			"One Sunday afternoon I was just reading some research papers when I noticed my laptop was at 7% charge. I quickly grabbed my charger and plugged it in, and that's when a thought occurred to me. Why don't most Windows laptops make a sound when the charger is connected or disconnected? Certain fruity laptops do that, and it sounds satisfying to hear that little chime. After doing some research, I found that one can just write an AutoHotkey script for this, but most users are not aware of that. To simplify it for myself and for them, I decided to make my first Windows application for this. I wanted it to be lightweight and look modern, following all the best practices. I hopped on to Claude Opus 5 and worked with it to build the app. The hardest part was getting the fruity sound just right. I experimented with various sound generating codes and finally settled on one that mostly resembles the original chime.\n\nWhile building the UI, one interesting bug I encountered was that it would play a loud feedback-type buzz instead of the real sounds. It turned out to be one line in the mixer. NAudio passes you a `float[]` that is really a `byte[]` underneath, because it overlays both array types at the same memory address so the same buffer can be read either way. Reading and writing through the `float[]` reference steps four bytes at a time, since the compiler goes by the declared type. `Array.Clear` does not do that. It looks at what the object actually is at runtime and clears that many *bytes*. So every time the mixer thought it was wiping 960 floats, it was really wiping 960 bytes, leaving three quarters of the buffer still holding the previous fragment of audio. The sound card dutifully played that fragment again on every callback, which is where the buzz came from. Replacing `Array.Clear` with a plain `for` loop fixed it.\n\nSince Claude can't hear audio, what actually found the bug was a small tool it wrote that plays a sound, records the speakers back through WASAPI loopback, and prints the level every 50 milliseconds. The numbers showed the output rising for the chime and then sitting at a constant level forever instead of falling back to silence. This is what led to finding the gnarly bug.",
		shortDescription: 'A simple Windows app that plays a sound when your charger is connected or disconnected',
		year: 2026,
		technologies: ['C#', 'WinUI 3', '.NET', 'NAudio'],
		slug: 'chargle'
	},
	{
		name: "Arihant's Food Journal",
		codeUrl: 'https://github.com/Arihant25/arihants-food-journal',
		deployedUrl: 'https://arihants-food-journal.vercel.app/',
		coverImage: '/projects/arihants-food-journal/journal-1.png',
		screenshots: [
			'/projects/arihants-food-journal/journal-2.png',
			'/projects/arihants-food-journal/journal-3.png',
			'/projects/arihants-food-journal/journal-4.png'
		],
		description:
			"I wanted a simple way to keep track of what I was eating without manually entering every nutritional detail. Arihant's Food Journal is a food tracking web app that uses an LLM to help with food logging and completion. It makes recording meals easier while keeping track of daily food intake and nutrition.",
		shortDescription: 'A food tracking web app that uses an LLM to fill in nutrition values for you',
		year: 2026,
		technologies: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Recharts', 'LLM'],
		slug: 'arihants-food-journal'
	},
	{
		name: 'DecidArch',
		codeUrl: 'https://github.com/Arihant25/decidarch',
		coverImage: '/projects/decidarch/decidarch-1.png',
		screenshots: [
			'/projects/decidarch/decidarch-2.png',
			'/projects/decidarch/decidarch-4.png',
			'/projects/decidarch/decidarch-3.png',
		],
		description:
			"I took the Software Engineering course last semester (Spring '26), and in that Professor Karthik made everyone play a game called DecidArch in groups of 5. Inspired by the game, I made an online multiplayer version of it with the exact cards and rules. I also added a newer version of the game that has Ethics aware decision-making.",
		shortDescription: 'An online multiplayer version of DecidArch, a software architecture decision-making game',
		year: 2026,
		technologies: ['Next.js', 'Socket.io', 'TypeScript'],
		slug: 'decidarch'
	},
	{
		name: 'pyterametrics',
		codeUrl: 'https://github.com/Arihant25/pyterametrics/',
		deployedUrl: 'https://pypi.org/project/pyterametrics/',
		coverImage: '/projects/pyterametrics/pyterametrics-1.png',
		description:
			'A Python port of the TerraMetrics Terraform quality metrics tool, originally written in Java. It parses `.tf` files and computes around 100 structural and quality metrics from their Abstract Syntax Trees. I validated the Python port against 5,594 Terraform blocks to ensure behavioral equivalence with the Java implementation. Read my [blog post](/blog/porting-terrametrics-to-python) for a more detailed analysis of the parser and the validation results.',
		shortDescription: 'A Python port of TerraMetrics for Terraform quality metrics',
		year: 2026,
		technologies: ['Python', 'Terraform'],
		slug: 'pyterametrics'
	},
	{
		name: 'SERC Resource Tracker',
		codeUrl: 'https://github.com/Arihant25/serc-resource-tracker',
		deployedUrl: 'https://serc-resource-tracker.vercel.app/',
		coverImage: '/projects/serc-resource-tracker/serc-resource-tracker-1.png',
		screenshots: ['/projects/serc-resource-tracker/serc-resource-tracker-2.png'],
		description:
			"Our lab at SERC has several machines that can be used by any student. So I made a resource tracker website that lets people reserve machines, clearly shows who's using what, and also has analytics. I also created a Discord bot that regularly checks if the machines are actually in use or idle for more than 2 hours, and edits its message on a channel in the lab server.",
		shortDescription:
			'Live availability and reservations for shared lab machines, plus a Discord bot that pings when one is idle',
		year: 2026,
		technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Python', 'Prometheus', 'Grafana', 'Discord'],
		slug: 'serc-resource-tracker'
	},
	{
		name: "Is It Open?",
		codeUrl: 'https://github.com/Arihant25/isitopen',
		deployedUrl: 'https://isitopen.vercel.app/',
		coverImage: '/projects/isitopen/isitopen-1.png',
		screenshots: [
			'/projects/isitopen/isitopen-2.png',
			'/projects/isitopen/isitopen-3.png',
		],
		description:
			'Is It Open? is a web application that helps users find out whether a particular establishment (like a canteen or store) is currently open or closed. The shop owners are given a pin that they can use to login to the app and set their own status. They can also enter any text for giving extra information, which automatically disappears after 12 hours. Going around to all the owners and explaining them the usage of the app was a learning experience in itself. The project also did not have a rate limit on the number of login allowed initially, which led to some people bruteforcing their way in. This was fixed later by adding ingenious rate limit logic, considering that the entire codebase is open source. This project was made in collaboration with Tanish Taneja, who approached me with the idea to create this.',
		shortDescription: 'Check if a business is currently open or closed in IIITH',
		year: 2025,
		technologies: ['Next.js', 'MongoDB'],
		slug: 'isitopen'
	},
	{
		name: "ISEC '26 Workshop Website",
		codeUrl: 'https://github.com/genai4se/ISEC26-Workshop',
		deployedUrl: 'https://genai4se.github.io/ISEC26-Workshop/',
		coverImage: '/projects/isec26/isec26-1.png',
		screenshots: [
			'/projects/isec26/isec26-3.png',
			'/projects/isec26/isec26-4.png',
			'/projects/isec26/isec26-2.png'
		],
		description:
			'I was asked to make the official website of the Third Workshop on Generative AI based Software Engineering, part of ISEC (Innovations in Software Engineering Conference) 2026, IIS Jaipur. I used Next.js to make this website, and deployed it as a static site on GitHub Pages. This was yet another experience in working with Next.js for static sites, but the first time I maintained a conference-related website. Coincidentally, I participated and won first prize along with my team (Vijay Aravynthan and Itikela Bhaskar) in the Data Science challenge held as part of the conference, which is how I got to attend the conference.',
		shortDescription: 'Official website of ISEC 26 Workshop on Generative AI based Software Engineering',
		year: 2025,
		technologies: ['Next.js', 'GitHub Pages'],
		slug: 'isec-26'
	},
	{
		name: 'SustAInd Website',
		deployedUrl: 'https://sa4s-serc.github.io/sustaind/',
		coverImage: '/projects/sustaind/sustaind-1.png',
		screenshots: [
			'/projects/sustaind/sustaind-2.png',
			'/projects/sustaind/sustaind-3.png',
			'/projects/sustaind/sustaind-4.png'
		],
		description:
			'I was asked to build this website for SustAInd, a research project borne out of the ANRF grant by my advisor. It was built using Next.js and deployed as a static site on GitHub Pages. I learnt a lot about how to build Next.js components for static sites, mostly through trial and error due to the lack of good documentation.',
		shortDescription: 'The official website of SustAInd, a research project at SERC, IIITH.',
		year: 2025,
		technologies: ['Next.js', 'GitHub Pages'],
		slug: 'sustaind'
	},
	{
		name: 'Canteen Ordering System',
		coverImage: '/projects/cos/cos-1.png',
		screenshots: [
			'/projects/cos/cos-2.png',
			'/projects/cos/cos-3.png',
			'/projects/cos/cos-4.png',
			'/projects/cos/cos-5.png'
		],
		description:
			'A web application for ordering food from any canteen at IIIT Hyderabad. It was made in collaboration with Sanyam Gandhi, then the elected head of Stall Committee. He asked me to collaborate on this after seeing my work on the Food@IIIT app.',
		shortDescription: 'A web application for ordering food from any canteen at IIIT Hyderabad',
		year: 2025,
		technologies: ['SvelteKit', 'TailwindCSS'],
		slug: 'cos'
	},
	{
		name: 'LeetCode Tracker',
		codeUrl: 'https://github.com/Arihant25/leetcode-tracker',
		deployedUrl: 'https://leetcode-tracker-lemon.vercel.app',
		coverImage: '/projects/leetcode-tracker/leetcode-tracker1.png',
		screenshots: [
			'/projects/leetcode-tracker/leetcode-tracker2.png',
			'/projects/leetcode-tracker/leetcode-tracker3.png',
			'/projects/leetcode-tracker/leetcode-tracker4.png'
		],
		description:
			"I used to keep track of every LeetCode problem I solved in a Google Sheet, thinking it would help me stay organized and consistent. It worked for a while, but over time, the process became frustrating, especially when I had to manually check for duplicates every time I added something new. What started as a simple system quickly turned into a tedious chore.\n\nOne day, when I was planning to get back into solving problems, I did what any seasoned procrastinator would do—I decided to build a tool instead. Writing code to avoid writing code seemed strangely satisfying, and so I went with it.\n\nI put together a quick version using Gemini CLI, and whenever I ran into something that felt too annoying to figure out alone, I asked Claude or used Copilot to nudge me in the right direction. A few sessions later, it was actually working the way I wanted.\n\nWhat began as a detour from practicing ended up becoming a small but useful project. It has already made my own life easier, and if you're anything like me, it might make yours a little easier too.\n\nSomething new I tried for this project is internationalization (i18n). I used the Next.js i18n routing feature to make it available in multiple languages, and it was surprisingly straightforward. The app is currently available in English, Hindi, French, Japanese, and Chinese.",
		shortDescription: 'A tool to track your LeetCode progress and revision',
		year: 2025,
		technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'MongoDB'],
		slug: 'leetcode-tracker'
	},
	{
		name: 'Again',
		codeUrl: 'https://github.com/Arihant25/again',
		deployedUrl: 'https://play.google.com/store/apps/details?id=com.arihant.streaks',
		coverImage: '/projects/again/again.png',
		screenshots: [
			'/projects/again/1.png',
			'/projects/again/2.png',
			'/projects/again/3.png',
			'/projects/again/4.png',
			'/projects/again/5.png'
		],
		description:
			'Again is a minimalist habit tracker designed for privacy and personalization. Not having any previous experience working with native Android apps, I originally started this as an experiment just to see how far I could get with AI. I also needed such an app for myself, but the ones on the Play Store usually missed some crucial feature, had dated UIs, or were too expensive. Hence, I made my own. I got a trademark infringement notice on 20 October 2026, so I renamed it from Streaks to Again.',
		shortDescription:
			'Minimalist, private habit tracker with home screen widget and full personalization.',
		year: 2025,
		technologies: ['Kotlin', 'Android Studio'],
		slug: 'again'
	},
	{
		name: 'Dentimplant',
		deployedUrl: 'https://dentimplant.co.in',
		coverImage: '/projects/dentimplant/dentimplant-1.png',
		screenshots: [
			'/projects/dentimplant/dentimplant-2.png',
			'/projects/dentimplant/dentimplant-3.png',
			'/projects/dentimplant/dentimplant-4.png'
		],
		description:
			'Dentimplant is an additional service provided by the Affordable Implant Dentistry (AID) initiative started by my father. It allows dentists to completely manage their implant practice online, from keeping track of all their patients and their treatments, to keeping a record of their inventory and finances.',
		shortDescription: 'Implant practice management platform for dentists',
		year: 2025,
		technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'MongoDB'],
		slug: 'dentimplant'
	},
	{
		name: 'MyIIIT App',
		coverImage: '/projects/myiiit/myiiit-1.png',
		screenshots: [
			'/projects/myiiit/myiiit-2.png',
			'/projects/myiiit/myiiit-3.png',
			'/projects/myiiit/myiiit-4.png',
			'/projects/myiiit/myiiit-5.png'
		],
		deployedUrl: 'https://ims-app.iiit.ac.in/',
		description:
			'MyIIIT is a mobile application that was built completely by students in 2023 as a project in the Design and Analysis of Softare Systems Course. It was built using React Native and deployed on the Google Play Store and Apple App Store. The backend uses FastAPI. I and a couple of my friends were asked to continue work on it by our seniors, and help maintain it. We started with redesigning the UI to look more polished and modern. Now, we are adding more features as requirements arise. I also helped in conducting interviews and recruiting new members to the team. One of the biggest contributions I made is adding Firebase notifications for background updates. This was also my first time working with Firebase.',
		shortDescription: 'The official mobile app of IIITH.',
		year: 2025,
		technologies: ['React Native', 'FastAPI', 'Firebase'],
		slug: 'myiiit'
	},
	{
		name: 'boxed',
		codeUrl: 'https://github.com/Arihant25/boxed',
		deployedUrl: 'https://arihant25.github.io/boxed/',
		coverImage: '/projects/boxed/boxed1.png',
		screenshots: [
			'https://arihant25.github.io/boxed/light.png',
			'https://arihant25.github.io/boxed/dark.png'
		],
		description:
			"I thought... \"What if there were an editor so simple that there was no friction between thoughts in your head, and on the screen?\" So I made boxed, a markdown editor with as little clutter as possible. In fact, there's not even a save button! It's done via Ctrl+S and Ctrl+O to open files. I did provide a timer though at the request of a friend Ira, so that you feel the need to get work done. And there's a prompts feature that gives a random fiction or non-fiction prompt to get you started.",
		shortDescription: 'A brutally minimalist markdown editor',
		year: 2025,
		technologies: ['Rust', 'Tauri', 'Markdown', 'HTML', 'CSS', 'JavaScript'],
		slug: 'boxed'
	},
	{
		name: 'Food@IIIT',
		codeUrl: 'https://github.com/Arihant25/food-iiit',
		deployedUrl: 'https://food-iiit.vercel.app',
		coverImage: '/projects/foodiiit/foodiiit1.png',
		screenshots: ['/projects/foodiiit/foodiiit2.png', '/projects/foodiiit/foodiiit3.png'],
		description:
			"IIIT Hyderabad introduced a new mess system in 2025, which involves each student getting a QR code which they show to avail a meal in the messes. But, sometimes, people just don't want to eat in the mess, and it's too late to cancel. Worry not, because Food@IIIT is here! Students can list their meals, and the site uses the MessAPI of IIIT-H to get the status of the meal, and once verified puts it up on the listings page. Anyone can bid for the meal, and the seller can choose a bidder to send the QR to. The site has detailed analytics for your purchases and sales, and even a leaderboard. This is just half the site though. The other half is focussed on canteens, and acts as a platform where anyone can cast votes on their favourite canteen food, and downvote the bad ones. Everything has search, sort and filtering features. On the technical side, this site was my first interaction with PostgreSQL databases in the form of Supabase, which allowed votes, bids, listings, etc. to be shown in real-time across the site. Whenever someone casts a vote, everyone on the site is notified by a toast notification. I also tried for a radically different design from the usual websites, hence I opted for the Neobrutalist design style. It also includes tasteful haptic feedback for specific buttons.",
		shortDescription: 'One stop shop to manage your mess and canteen food',
		year: 2025,
		technologies: ['Next.js', 'Supabase', 'TypeScript', 'TailwindCSS'],
		slug: 'food-at-iiit'
	},
	{
		name: 'IHS Marks Analyzer',
		codeUrl: 'https://github.com/Arihant25/ihs-marks-analyzer',
		deployedUrl: 'https://ihs-marks-analyzer.vercel.app',
		coverImage: '/projects/ihs-marks-analyzer/ihs-marks-analyzer1.png',
		screenshots: [
			'/projects/ihs-marks-analyzer/ihs-marks-analyzer2.png',
			'/projects/ihs-marks-analyzer/ihs-marks-analyzer3.png',
			'/projects/ihs-marks-analyzer/ihs-marks-analyzer4.png',
			'/projects/ihs-marks-analyzer/ihs-marks-analyzer5.png'
		],
		description:
			'Some people who took the Introduction to Human Sciences Spring 2025 course at IIIT-H felt that the paper correction was unfair, and that some Teaching Assistants, were biased towards giving more marks, while others were the opposite. This was concerning, so to set the record straight, we made this website to ask people to upload their marks, so we can analyse them and show the results here. We used a modern Web 3.0-esque design style with a pure black dark mode and neon colors. This was made in collaboration with Mohit Kumar Singh.',
		shortDescription: "Data analysis of people's grades in Introduction to Human Sciences course",
		year: 2025,
		technologies: ['Next.js', 'TailwindCSS', 'TypeScript'],
		slug: 'ihs-marks-analyzer'
	},
	{
		name: 'Saathi',
		codeUrl: 'https://github.com/Arihant25/saathi',
		deployedUrl: 'https://saathi-eight.vercel.app/',
		coverImage: '/projects/saathi/saathi1.png',
		screenshots: [
			'/projects/saathi/saathi2.png',
			'/projects/saathi/saathi3.png',
			'/projects/saathi/saathi4.png',
			'/projects/saathi/saathi5.png',
			'/projects/saathi/saathi6.png',
			'/projects/saathi/saathi7.png',
			'/projects/saathi/saathi8.png'
		],
		description:
			"This was our winning submission for the HackIIIT Hackathon organised by the Open Source Developers' Group of IIIT Hyderabad. It is a mental health wellness platform that consists of gamification, anonymous community forums, meditation and yoga sessions, book and music recommendations, and all of this is powered by an agentic AI system. The agentic AI system remembers the user's mood progression throughout time, and the apps theme subtly changes to accommodate for it too. The framework for the agentic AI is MOYA, made by the startup MontyCloud, who also sponsored the event and set the problem statements. My team consisted of Aviral Gupta, Inesh Dheer, Shreyas Deb, and Shreyas Mehta. We won the prize for Best Product in the hackathon, and internship offers at MontyCloud.",
		shortDescription: 'Agentic AI mental health wellness app',
		year: 2025,
		technologies: ['Next.js', 'FastAPI', 'GPT-4'],
		slug: 'saathi'
	},
	{
		name: 'YADA',
		codeUrl: 'https://github.com/Arihant25/yada',
		coverImage: '/projects/yada/yada1.png',
		screenshots: [
			'/projects/yada/yada2.png',
			'/projects/yada/yada3.png',
			'/projects/yada/yada4.png',
			'/projects/yada/yada5.png',
			'/projects/yada/yada6.png',
			'/projects/yada/yada7.png'
		],
		description:
			'This was an assignment for the Design and Analysis of Software Systems Spring 2025 course at IIIT-H. We had to make a diet manager app with several features like calorie tracking, meal database management, daily food logs, etc. We also had to make documentation for it in terms of UML diagrams. This was made in collaboration with Mohit Kumar Singh.',
		shortDescription: 'Yet Another Diet Assistant in Rust',
		year: 2025,
		technologies: ['Rust'],
		slug: 'yada'
	},
	{
		name: 'SERC Website',
		codeUrl: 'https://github.com/avi1o1/SERC-Website',
		deployedUrl: 'https://serc.iiit.ac.in/',
		coverImage: '/projects/serc-website/serc-website1.png',
		screenshots: [
			'/projects/serc-website/serc-website2.png',
			'/projects/serc-website/serc-website3.png',
			'/projects/serc-website/serc-website4.png',
			'/projects/serc-website/serc-website5.png'
		],
		description:
			"The previous SERC website was outdated and built with a drag-and-drop editor, which did not reflect the standards of IIIT Hyderabad's premier software engineering lab. Recognizing this, we undertook a complete redesign from the ground up, focusing on modern aesthetics and robust design principles. The result is a visually appealing, user-friendly, and technically sound website that better represents the lab's mission and activities. This project was a collaborative effort with Aviral Gupta and Mohit Kumar Singh.",
		shortDescription: 'Official website of the Software Engineering Research Center',
		year: 2025,
		technologies: ['Next.js', 'Typescript', 'ESLint', 'TailwindCSS'],
		slug: 'serc-website'
	},
	{
		name: 'Treasure Trove',
		codeUrl: 'https://github.com/Arihant25/treasure-trove',
		deployedUrl: 'https://treasure-trove-iiit.vercel.app',
		coverImage: '/projects/treasure-trove/treasure-trove1.png',
		screenshots: [
			'/projects/treasure-trove/treasure-trove2.png',
			'/projects/treasure-trove/treasure-trove3.png',
			'/projects/treasure-trove/treasure-trove4.png',
			'/projects/treasure-trove/treasure-trove5.png',
			'/projects/treasure-trove/treasure-trove6.png',
			'/projects/treasure-trove/treasure-trove7.png',
			'/projects/treasure-trove/treasure-trove8.png'
		],
		description:
			"In the course Design and Analysis of Software Systems Spring 2025 at IIIT-H, our first assignment was to make a buy/sell listing website for IIIT. I may have gotten slightly overboard with the design though, and added dynamic listing creation, seller reviews and ratings, image zoom on hover, share buttons, skeleton loaders, and so on. Which explains why I got full marks for this, not to brag or anything though. In fact the skeleton loaders were the first time I did something like that, so I may or may not have added a fake delay on some pages just so people can enjoy their beauty. And there's an AI chatbot powered by Claude, that may not work because I do not have the API key set anymore. The site was designed using ShadCN, another first. I also decided for a pirate theme because I liked the idea.",
		shortDescription: 'Pirate themed buy and sell web app',
		year: 2025,
		technologies: ['React', 'Express', 'MongoDB', 'Tailwind CSS'],
		slug: 'treasure-trove'
	},
	{
		name: 'Wikimedia Communities Activity Alert System',
		codeUrl: 'https://github.com/indictechcom/community-activity-alerts',
		deployedUrl: 'https://community-activity-alerts-system.toolforge.org/',
		coverImage: '/projects/wikimedia-alert/wikimedia-alert1.png',
		description:
			'Built for the Wikimedia Hackathon 2024, this dashboard helps Wikimedia community members monitor unusual website traffic and take action, such as organizing events or analyzing impact. I developed the website while my collaborator, Navya Sri Kalli, handled the Python data analysis.',
		shortDescription: 'Unusual traffic monitoring system for Wikimedia',
		year: 2024,
		technologies: ['Flask', 'MediaWiki API', 'DuckDB', 'Pandas'],
		slug: 'wikimedia-alert'
	},
	{
		name: 'AdvantEdge NFS',
		codeUrl: 'https://github.com/avi1o1/AdvantEdge',
		coverImage: '/projects/advantedge-nfs/advantedge1.png',
		screenshots: [
			'/projects/advantedge-nfs/advantedge2.png',
			'/projects/advantedge-nfs/advantedge3.png'
		],
		description:
			'This was the course project of Operating Systems and Networks in Monsoon 2024, at IIIT-H. It is a network file system, that has three components - clients, naming servers, and storage servers. The naming server facilitates the connection between multiple clients and storage servers. This has redundancy built in, so data is backed up across storage servers. It is also scalable and can accommodate a huge number of servers. It can even stream files over the network. This was made in collaboration with Anirudh Sankar, Aviral Gupta, and Mohit Kumar Singh.',
		shortDescription: 'A scalable network file system written in C',
		year: 2024,
		technologies: ['C', 'Linux', 'Makefile', 'Doxygen', 'Network Programming'],
		slug: 'advantedge-nfs'
	},
	{
		name: 'Quoty',
		codeUrl: 'https://github.com/Arihant25/quoty',
		deployedUrl: 'https://chromewebstore.google.com/detail/quoty/napjbhgffnpcdaebebhnoiffjgeegbed',
		coverImage: '/projects/quoty/quoty-1.png',
		screenshots: [
			'/projects/quoty/quoty-2.png',
			'/projects/quoty/quoty-3.png'
		],
		description:
			"I was procrastinating instead of studying for my end semester examinations, and I found myself using ChatGPT frequently, so I thought of finally making this project that I wanted to for many months.",
		shortDescription: 'A browser extension that replaces the ChatGPT home screen quote with your own content',
		year: 2026,
		technologies: ['JavaScript', 'Chrome Extension API', 'HTML', 'CSS'],
		slug: 'quoty'
	},
	{
		name: 'Fallen Guys',
		codeUrl: 'https://github.com/Arihant25/fallen-guys',
		deployedUrl: 'https://arihant25.github.io/fallen-guys/src/html/index.html',
		coverImage: '/projects/fallen-guys/fallen-guys1.png',
		description:
			'A fall detection system using IoT devices that alerts caregivers when a fall is detected for elderly care. Our system detects falls in real-time and alerts caregivers. It includes an accelerometer and GPS sensors under the hood, and has a custom designed 3D printed case, which won an award in a 3D design competition in college. This was the course project of the course Embedded Systems Workshop Monsoon 2024 at IIIT Hyderabad. This was made in collaboration with Anirudh Sankar, Aviral Gupta, and Mohit Kumar Singh. ',
		shortDescription: 'A fall detection system using IoT',
		year: 2024,
		technologies: ['ESP32', 'HTML', 'CSS', 'JavaScript'],
		slug: 'fallen-guys'
	},
	{
		name: 'arihant.sh',
		codeUrl: 'https://github.com/Arihant25/arihant.sh',
		coverImage: '/projects/arihant.sh/arihant.sh1.png',
		description:
			'A custom shell implemented in low-level C, supporting pipes, redirection, and common shell operations. This was an individual assignment for the Operating Systems and Networks Monsoon 2024 course, and I took 60 hours to complete it.',
		shortDescription: 'A custom shell in low level C',
		year: 2024,
		technologies: ['C', 'Operating Systems', 'Unix'],
		slug: 'arihant-shell'
	},
	{
		name: 'Sports Council Website',
		codeUrl: 'https://github.com/Arihant25/sports-council-iiith',
		deployedUrl: 'https://sports.iiit.ac.in',
		coverImage: '/projects/sports-council/sports-council1.png',
		screenshots: [
			'/projects/sports-council/sports-council2.png',
			'/projects/sports-council/sports-council3.png',
			'/projects/sports-council/sports-council4.png'
		],
		description:
			'The official website of the Sports Council at IIIT Hyderabad was developed and released (during my tenure as one of the two people in its Tech Team) to serve as a comprehensive platform for all sports-related activities on campus. It features detailed event information, team rosters, announcements, and resources for students and faculty. The site is designed to be visually engaging and user-friendly, ensuring that visitors can easily find schedules, results, and updates about ongoing and upcoming tournaments. The project was built using SvelteKit, FastAPI, MongoDB, TailwindCSS, and TypeScript, ensuring a modern and scalable architecture (it has to be, it is used by 1000+ users every year after all). This website was made in collaboration with Mohit Kumar Singh and Aaditya Vardhan Narain.',
		shortDescription: 'Official website of Sports Council at IIITH',
		year: 2024,
		technologies: ['SvelteKit', 'FastAPI', 'MongoDB', 'TailwindCSS', 'TypeScript'],
		slug: 'sports-council-website'
	},
	{
		name: 'Fuse',
		codeUrl: 'https://github.com/Arihant25/fuse',
		deployedUrl: 'https://fuse-wqrs.onrender.com/',
		coverImage: '/projects/fuse/fuse1.png',
		screenshots: ['/projects/fuse/fuse2.png'],
		description:
			'This was a course project for the course Introduction to Software Systems in Spring 2024. It takes in images in any format, and outputs a video in a variety of formats and resolutions. One can add sounds from the library, or upload their own, and also diverse transitions between images. It uses FFMPEG under the hood to process videos in parallel, but the real selling point of this application is its UI and UX. This was made in collaboration with Team Code Fusion, consisting of Aviral Gupta and Mohit Kumar Singh. A hilarious bug caused all images to be widened, and we left it in because it made every video 10x better.',
		shortDescription: 'Image to video convertor in vanilla web technologies',
		year: 2024,
		technologies: ['Flask', 'HTML', 'CSS', 'JavaScript'],
		slug: 'fuse'
	},
	{
		name: 'Fiery',
		codeUrl: 'https://github.com/unignoramus11/fiery',
		deployedUrl: 'https://unignoramus11.github.io/fiery/src/html/index.html',
		coverImage: '/projects/fiery/fiery1.png',
		description:
			'Fire detection system using IoT sensors and to provide early warnings and alerts. It consisted of an ESP32 microcontroller, connected to various sensors like smoke sensor, flame sensor, etc. I contributed to this project by making the dashboard, which contained the metrics from all the sensors, and alerted users in case of fire. It was the course project for Introduction to IoT Sprint 2024. This was made in collaboration with Karthik Malavathula, Aviral Gupta, and Mohit Kumar Singh.',
		shortDescription: 'Fire detection system using IoT',
		year: 2024,
		technologies: ['ESP32', 'IoT', 'HTML', 'CSS', 'JavaScript'],
		slug: 'fiery'
	},
	{
		name: 'GradR',
		codeUrl: 'https://github.com/Arihant25/gradr',
		deployedUrl: 'https://gradr-iiit.vercel.app',
		coverImage: '/projects/gradr/gradr1.png',
		screenshots: [
			'/projects/gradr/gradr5.png',
			'/projects/gradr/gradr2.png',
			'/projects/gradr/gradr3.png',
			'/projects/gradr/gradr4.png'
		],
		description:
			'This is a website made in React in the Neuromorphic design style. It contains most of the courses of the first two years at IIIT Hyderabad, and allows you to enter your marks in each course. It then calculates your course total, because different components have different weightages. The weightages are crowdsourced from students, and the website is open-source so anyone can submit any modifications. It also has a feature to calculate your CGPA and SGPA. This was made in collaboration with Aviral Gupta. We made it because we were tired of using a calculator and manually entering the weightages for each course.',
		shortDescription: 'Crowdsourced marks calculator tool for any course at IIIT',
		year: 2024,
		technologies: ['Next.js', 'TailwindCSS', 'TypeScript'],
		slug: 'gradr'
	},
	{
		name: 'inkvent',
		codeUrl: 'https://github.com/Arihant25/inkvent',
		deployedUrl: 'https://arihant25.github.io/inkvent/',
		coverImage: '/projects/inkvent/inkvent1.png',
		screenshots: ['/projects/inkvent/inkvent2.png'],
		description:
			'My friend Ira is a prolific writer, so I thought to present her with a blog that she can use to showcase her writing to the world. It is made such that articles can be written in simple Markdown, and later are converted to HTML pages for the static site. At her request, every article includes a related song meant to be listened to while reading the contents.',
		shortDescription: 'A blog I made for a friend',
		year: 2023,
		technologies: ['JavaScript', 'MarkDown', 'HTML', 'CSS'],
		slug: 'inkvent'
	},
	{
		name: 'Chooseplay',
		codeUrl: 'https://github.com/Arihant25/chooseplay',
		deployedUrl: 'https://arihant25.github.io/chooseplay/',
		coverImage: '/projects/chooseplay/chooseplay_1.png',
		description:
			'This is a single page website made in vanilla HTML, CSS, and JS that takes in a list of players, and divides them into two teams randomly. I made this because every time I played football or basktetball with friends, we had to spend a significant amount of time and bickering on who gets to be in which team. This solved it fair and square.',
		shortDescription: 'A simple web tool to distribute players across 2 teams.',
		year: 2022,
		technologies: ['HTML', 'CSS', 'JavaScript'],
		slug: 'chooseplay'
	},
	{
		name: 'Class Link Check',
		codeUrl: 'https://github.com/AmiMappy/class-link-check',
		deployedUrl: 'https://amimappy.github.io/class-link-check/',
		coverImage: '/projects/class_link_check/clc1.jpg',
		screenshots: ['/projects/class_link_check/clc2.jpg', '/projects/class_link_check/clc3.jpg'],
		description:
			"Class Link Check is a browser extension that monitors your Google Classroom page and notifies you as soon as the online class (Google Meet) link is released. The idea was conceived by my friend AmiMappy, who wrote the JavaScript logic, while I handled the frontend in HTML and CSS, as well as the website and marketing material. This tool was especially helpful during the pandemic, ensuring students never missed the start of an online class by providing timely browser notifications and alerts. It also served as a great introduction to building browser extensions. What's more, at its peak it had over 2000 active users, according to the Chrome Web Store statistics.",
		shortDescription: 'A browser extension to notify when online class starts',
		year: 2021,
		technologies: ['JavaScript', 'Chrome Extension API', 'HTML', 'CSS'],
		slug: 'class-link-check'
	}
];
