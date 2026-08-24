/**
 * Complete Workshop Academy Course Catalog
 * This file contains all course data, modules, lessons, and quizzes
 */

export const COURSE_CATEGORIES = [
  {
    id: 'digital-safety',
    name: 'Digital Safety',
    slug: 'digital-safety',
    description: 'Master the fundamentals of staying safe online',
    icon: '🛡️',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'online-privacy',
    name: 'Online Privacy',
    slug: 'online-privacy',
    description: 'Protect your personal data and digital footprint',
    icon: '🔒',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'social-media-safety',
    name: 'Social Media Safety',
    slug: 'social-media-safety',
    description: 'Navigate social platforms safely and confidently',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'cyberbullying',
    name: 'Cyberbullying & Harassment',
    slug: 'cyberbullying',
    description: 'Recognize, respond to, and report online harassment',
    icon: '🚨',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'scams-phishing',
    name: 'Scams & Phishing',
    slug: 'scams-phishing',
    description: 'Identify and avoid online scams and phishing attacks',
    icon: '⚠️',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    color: 'from-orange-500 to-amber-500',
  },
  {
    id: 'password-security',
    name: 'Password & Account Security',
    slug: 'password-security',
    description: 'Create and maintain strong account security',
    icon: '🔐',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    color: 'from-green-500 to-teal-500',
  },
  {
    id: 'personal-data-protection',
    name: 'Personal Data Protection',
    slug: 'personal-data-protection',
    description: 'Learn how to shield your sensitive information and reduce your online exposure.',
    icon: '🛡️',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'digital-confidence',
    name: 'Digital Confidence',
    slug: 'digital-confidence',
    description: 'Build healthy habits, self-assurance, and calm online behavior.',
    icon: '✨',
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80',
    color: 'from-fuchsia-500 to-pink-500',
  },
];

export const COURSES = [
  {
    id: 'master-digital-safety',
    slug: 'master-your-digital-safety',
    title: 'Master Your Digital Safety',
    category: 'digital-safety',
    instructor: 'Secure Her Academy',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    description: 'A comprehensive introduction to digital safety. Learn how to protect yourself online, understand common risks, and develop safe browsing habits.',
    fullDescription: 'This foundational course teaches you everything you need to know about staying safe in the digital world. From understanding your digital footprint to recognizing suspicious activity, you\'ll build a strong foundation for online security.',
    difficulty: 'Beginner',
    duration: '4-5 hours',
    students: 1250,
    rating: 4.8,
    reviews: 248,
    whatYouLearn: [
      'Understand common online risks and how to avoid them',
      'Create and manage strong passwords securely',
      'Recognize and report suspicious activity',
      'Develop healthy digital habits',
      'Protect your personal information online',
    ],
    requirements: ['No prior knowledge needed'],
    modules: [
      {
        id: 'module-1',
        title: 'Understanding Digital Safety',
        lessons: [
          {
            id: 'lesson-1',
            title: 'What Is Digital Safety?',
            duration: '12 min',
            videoId: 'bLIsYQVTFMY',
            content: `Digital safety means protecting yourself from online threats while enjoying the internet. Just like you lock your front door, you need to secure your online presence.

Key concepts:
• Your digital identity is valuable
• Online risks are real but preventable
• Safety is a habit, not a one-time action
• You have the power to protect yourself

In this lesson, you'll learn that digital safety isn't about avoiding the internet—it's about using it wisely.`,
            tips: ['Start small with one new safety habit per week', 'Tell a trusted adult if something feels wrong online'],
            quiz: [
              {
                id: 'q1',
                question: 'What is digital safety?',
                options: [
                  'Never going online',
                  'Protecting yourself from online threats while enjoying the internet safely',
                  'Only for older people',
                  'Having antivirus software only',
                ],
                correct: 1,
                explanation: 'Digital safety is about using the internet wisely and protecting yourself from threats while still enjoying its benefits.',
              },
              {
                id: 'q2',
                question: 'Why is personal data valuable online?',
                options: [
                  'It isn\'t valuable',
                  'It can be used for identity theft, scams, and hacking',
                  'Only passwords are valuable',
                  'Only to advertisers, not hackers',
                ],
                correct: 1,
                explanation: 'Your personal data can be used by criminals for identity theft, scams, unauthorized access, and other malicious purposes.',
              },
              {
                id: 'q3',
                question: 'What\'s the best approach to digital safety?',
                options: [
                  'Avoid the internet completely',
                  'Develop good habits and stay aware',
                  'Only be careful on public WiFi',
                  'Trust everyone you meet online',
                ],
                correct: 1,
                explanation: 'Digital safety is about developing good habits, staying aware, and making smart choices consistently.',
              },
            ],
          },
          {
            id: 'lesson-2',
            title: 'Understanding Online Risks',
            duration: '15 min',
            videoId: '6M8CMOq8VPo',
            content: `Online risks are threats you may face when using the internet. Understanding them helps you avoid them.

Common online risks:
1. **Identity Theft**: Someone steals your personal info
2. **Phishing**: Fake emails/messages asking for passwords
3. **Malware**: Software that damages your device
4. **Scams**: Tricks to get money or personal info
5. **Cyberbullying**: Online harassment and bullying
6. **Data Breaches**: Websites losing your information
7. **Inappropriate Content**: Content not meant for your age

Each risk has specific signs and prevention strategies.

The good news? Most risks are preventable with knowledge and good habits.`,
            tips: ['If something seems too good to be true, it probably is', 'Use strong passwords on all important accounts'],
            quiz: [
              {
                id: 'q1',
                question: 'What is phishing?',
                options: [
                  'A type of fishing sport',
                  'Fake emails or messages trying to steal your information',
                  'A virus on your computer',
                  'Unwanted emails in general',
                ],
                correct: 1,
                explanation: 'Phishing is a social engineering attack where criminals send fake emails or messages pretending to be legitimate to trick you into revealing sensitive information.',
              },
              {
                id: 'q2',
                question: 'What is identity theft?',
                options: [
                  'Someone stealing your identity card',
                  'Someone using your personal information to impersonate you',
                  'Someone hacking into your social media',
                  'Someone taking photos of you',
                ],
                correct: 1,
                explanation: 'Identity theft occurs when someone uses your personal information to commit fraud, take out loans, or impersonate you for illegal purposes.',
              },
              {
                id: 'q3',
                question: 'How can you protect yourself from online risks?',
                options: [
                  'Never use the internet',
                  'Learn about risks and develop protective habits',
                  'Only trust big websites',
                  'Install any software offered',
                ],
                correct: 1,
                explanation: 'The best protection is education combined with good habits—knowing the risks helps you avoid them.',
              },
            ],
          },
          {
            id: 'lesson-3',
            title: 'Your Digital Footprint',
            duration: '13 min',
            videoId: 'BuhqCYLFeNw',
            content: `Your digital footprint is everything you do online. It includes posts, photos, comments, searches, and more.

Why your digital footprint matters:
• It's permanent (even deleted posts may still exist)
• Colleges and employers may review it
• It reveals information about you
• It can affect your safety and reputation
• It's part of your online identity

Tips for a positive digital footprint:
1. Think before posting (would a stranger seeing this bother you?)
2. Google yourself regularly
3. Adjust privacy settings on all platforms
4. Don't overshare personal information
5. Remember: The internet has a long memory

Your digital footprint is like your reputation—build it carefully.`,
            tips: ['Before posting, ask: "Would I want my future employer seeing this?"', 'Remember that your friends might screenshot your posts'],
            quiz: [
              {
                id: 'q1',
                question: 'What is a digital footprint?',
                options: [
                  'Your actual footprints in photos',
                  'The trail of information you leave online',
                  'Your password',
                  'Your phone number',
                ],
                correct: 1,
                explanation: 'Your digital footprint is the collection of all your online activities, including posts, photos, searches, likes, and comments.',
              },
              {
                id: 'q2',
                question: 'Why is your digital footprint permanent?',
                options: [
                  'It isn\'t permanent',
                  'Once posted online, information can be screenshot, copied, or cached',
                  'Only on Instagram',
                  'Only if you have lots of followers',
                ],
                correct: 1,
                explanation: 'Even deleted posts can be recovered, screenshot, or cached by search engines. The internet has a long memory.',
              },
              {
                id: 'q3',
                question: 'What should you consider before posting?',
                options: [
                  'Nothing, just post freely',
                  'How many likes you might get',
                  'Whether you\'d be comfortable with anyone seeing it',
                  'Only what your friends think',
                ],
                correct: 2,
                explanation: 'Consider whether your post is something you\'d be okay with future employers, parents, or strangers seeing.',
              },
            ],
          },
        ],
      },
      {
        id: 'module-2',
        title: 'Protecting Your Accounts',
        lessons: [
          {
            id: 'lesson-4',
            title: 'Creating Strong Passwords',
            duration: '14 min',
            videoId: 'aEmF3Iylvr4',
            content: `A strong password is your first line of defense against hackers. Learn how to create passwords that are hard to crack.

What makes a password strong:
✓ At least 12 characters (longer is better)
✓ Mix of uppercase and lowercase letters
✓ Numbers and special symbols
✓ Not based on personal information
✓ Unique for each account
✗ Your name or birthday
✗ Simple patterns (123456, qwerty)
✗ Dictionary words
✗ Same password everywhere

Password examples:
❌ Password123 (too common)
❌ Sarah2005 (contains personal info)
✅ K7#mP$xQ2!nB8vL (random, mixed characters)
✅ Tr0p!cal$unset@2024 (memorable but secure)

Pro tip: Use a password manager to store and generate strong passwords.`,
            tips: ['Never share your password with anyone, not even best friends', 'Change your password immediately if you suspect it\'s compromised'],
            quiz: [
              {
                id: 'q1',
                question: 'What makes a password strong?',
                options: [
                  'Your birthday',
                  'Long, with mixed characters (letters, numbers, symbols)',
                  'Your name spelled backwards',
                  'The same on all sites',
                ],
                correct: 1,
                explanation: 'Strong passwords are at least 12 characters long and include a mix of uppercase, lowercase, numbers, and symbols.',
              },
              {
                id: 'q2',
                question: 'Why should your password be unique to each account?',
                options: [
                  'For fun variety',
                  'If one account is hacked, all your accounts aren\'t compromised',
                  'Social media requires it',
                  'It doesn\'t matter',
                ],
                correct: 1,
                explanation: 'If you use the same password everywhere and one site is hacked, attackers can access all your accounts.',
              },
              {
                id: 'q3',
                question: 'How long should your password be?',
                options: [
                  '4-6 characters',
                  '8-10 characters',
                  'At least 12 characters',
                  'The length doesn\'t matter',
                ],
                correct: 2,
                explanation: 'Experts recommend passwords of at least 12 characters. Longer passwords are harder to crack.',
              },
            ],
          },
          {
            id: 'lesson-5',
            title: 'Two-Factor Authentication (2FA)',
            duration: '12 min',
            videoId: '0mvCeNsTa1g',
            content: `Two-Factor Authentication (2FA) adds an extra layer of security to your accounts. Even if someone steals your password, they can't log in without the second factor.

How 2FA works:
1. You enter your password
2. The system sends a code to your phone or email
3. You enter that code
4. You're logged in

Types of 2FA:
• **Text message codes** (SMS)
• **Authenticator apps** (Google Authenticator, Microsoft Authenticator)
• **Backup codes** (printed codes for emergencies)
• **Biometric** (fingerprint, face recognition)

Setting up 2FA:
1. Go to your account settings
2. Find "Security" or "Authentication"
3. Select "Enable 2FA"
4. Choose your method (app, text, etc.)
5. Save backup codes somewhere safe

2FA is like a security guard who checks your ID twice before letting you in.`,
            tips: ['Use an authenticator app rather than SMS when possible (more secure)', 'Save your backup codes in a safe place in case you lose your phone'],
            quiz: [
              {
                id: 'q1',
                question: 'What does 2FA provide?',
                options: [
                  'One layer of security',
                  'Two layers of security verification',
                  'Unlimited login attempts',
                  'Access to all accounts',
                ],
                correct: 1,
                explanation: '2FA (Two-Factor Authentication) requires two different verification methods, making it much harder for hackers to access your account.',
              },
              {
                id: 'q2',
                question: 'If someone gets your password but you have 2FA, what happens?',
                options: [
                  'They can log in immediately',
                  'They still need the second factor to log in',
                  'Your account is compromised',
                  'Nothing happens',
                ],
                correct: 1,
                explanation: 'Even with your password, a hacker still needs the second factor (like a code from your phone) to access your account.',
              },
              {
                id: 'q3',
                question: 'What are authenticator apps?',
                options: [
                  'Apps that steal your passwords',
                  'Apps that generate security codes for 2FA',
                  'Apps that login automatically',
                  'Apps for social media',
                ],
                correct: 1,
                explanation: 'Authenticator apps like Google Authenticator generate time-based codes for 2FA, making login more secure.',
              },
            ],
          },
          {
            id: 'lesson-6',
            title: 'Recognizing Suspicious Login Attempts',
            duration: '11 min',
            videoId: null,
            content: `Sometimes hackers try to access your accounts. Learn how to recognize suspicious login attempts and protect yourself.

Warning signs of unauthorized access:
⚠️ Login notifications from devices you don't recognize
⚠️ Unusual account activity (posts you didn't make)
⚠️ Password change confirmations you didn't request
⚠️ Emails about account recovery you didn't initiate
⚠️ Friends saying they received messages from you that you didn't send
⚠️ Unfamiliar devices linked to your account

What to do if you see suspicious activity:
1. Change your password immediately (from a secure device)
2. Enable 2FA if you haven't already
3. Review connected devices/apps
4. Check account recovery options (phone, email)
5. Report to the platform
6. Tell a trusted adult

Prevention strategies:
• Use strong, unique passwords
• Enable 2FA on all important accounts
• Log out of shared devices
• Review login history regularly
• Disable remote login features you don't use`,
            tips: ['Most platforms let you view your login history—check it monthly', 'If your email is hacked, all your other accounts are at risk (reset them first)'],
            quiz: [
              {
                id: 'q1',
                question: 'Which is a warning sign of unauthorized access?',
                options: [
                  'Receiving a birthday message from a friend',
                  'Getting a login notification from a device you don\'t recognize',
                  'Seeing a post you made',
                  'Normal app notifications',
                ],
                correct: 1,
                explanation: 'Login notifications from unfamiliar devices are a major warning sign that someone is trying to access your account.',
              },
              {
                id: 'q2',
                question: 'What\'s your first action if you suspect your account is hacked?',
                options: [
                  'Wait and see what happens',
                  'Change your password immediately from a secure device',
                  'Tell all your friends',
                  'Delete the account',
                ],
                correct: 1,
                explanation: 'Immediately change your password from a device you know is secure. This is your first defense.',
              },
              {
                id: 'q3',
                question: 'Why is your email account so important to protect?',
                options: [
                  'It\'s not important',
                  'If hacked, it can be used to reset all your other accounts',
                  'Only for receiving newsletters',
                  'Email is never valuable to hackers',
                ],
                correct: 1,
                explanation: 'Your email is the key to your digital identity. If hacked, attackers can reset passwords for all other accounts linked to it.',
              },
            ],
          },
        ],
      },
      {
        id: 'module-3',
        title: 'Staying Safe Online',
        lessons: [
          {
            id: 'lesson-7',
            title: 'Safe Browsing Habits',
            duration: '13 min',
            videoId: 'aO858HyFbKI',
            content: `Safe browsing means visiting websites securely and avoiding malicious content. Learn to browse with confidence.

Safe browsing tips:
✓ Look for the lock icon in the address bar (HTTPS)
✓ Check the domain name carefully (not misspelled versions)
✓ Avoid downloading from untrusted sources
✓ Never open attachments from unknown senders
✓ Keep your browser and OS updated
✓ Use a good antivirus program
✓ Disable auto-fill for sensitive information
✓ Clear cookies and browsing history regularly

Suspicious websites often:
❌ Have misspelled domain names
❌ Look copied or poorly designed
❌ Ask for passwords or payment unexpectedly
❌ Have broken links or outdated information
❌ Pop up with excessive ads
❌ Request unusual permissions

Browser security features:
• Bookmark important sites to avoid typing URLs
• Check for padlock icon before entering personal info
• Use incognito/private mode on shared computers
• Set strong search engine privacy settings

Remember: If a website feels off, trust your instincts and leave.`,
            tips: ['Bookmark important websites to avoid accidentally visiting fake versions', 'Never download files from pop-up windows or untrusted links'],
            quiz: [
              {
                id: 'q1',
                question: 'What does the lock icon in the address bar mean?',
                options: [
                  'The site is definitely safe',
                  'Your connection to the site is encrypted (HTTPS)',
                  'You\'ve been on this site before',
                  'The site has a password',
                ],
                correct: 1,
                explanation: 'The lock icon and HTTPS indicate your connection is encrypted, protecting data in transit from interception.',
              },
              {
                id: 'q2',
                question: 'What\'s a sign that a website might be fake?',
                options: [
                  'It has a unique design',
                  'The domain name is misspelled or unusual',
                  'It has a modern logo',
                  'It has lots of content',
                ],
                correct: 1,
                explanation: 'Fraudulent websites often use domain names that are misspelled versions of popular sites to trick users.',
              },
              {
                id: 'q3',
                question: 'What should you do before entering sensitive info on a website?',
                options: [
                  'Just enter it',
                  'Check for HTTPS and the lock icon',
                  'Ask a friend first',
                  'Use a VPN',
                ],
                correct: 1,
                explanation: 'Always verify the site has HTTPS encryption (lock icon) before entering passwords or payment information.',
              },
            ],
          },
          {
            id: 'lesson-8',
            title: 'Spotting Suspicious Links & Messages',
            duration: '12 min',
            videoId: '-kB5r4Jlclk',
            content: `Suspicious links and messages are common scam tactics. Learn to identify and avoid them.

Red flags for suspicious messages:
⚠️ Messages from accounts claiming to be companies with poor spelling
⚠️ Urgent requests ("Act now!" "Click immediately!")
⚠️ Offers that seem too good to be true
⚠️ Requests for passwords, credit cards, or personal info
⚠️ Shortened links (bit.ly, tinyurl) from unknown sources
⚠️ Messages from "friends" with unusual requests
⚠️ Grammar and spelling errors

Safe link practices:
✓ Hover over links to see the actual URL (don't click)
✓ Verify links go to the official site
✓ Never click links in unsolicited messages
✓ Go directly to websites by typing the URL
✓ Check sender email addresses carefully
✓ Call companies if you're unsure

Examples of suspicious messages:
❌ "Your account is locked! Click here to unlock!"
❌ "Claim your free gift card!"
❌ "You've been selected as our lucky winner!"
❌ "Urgent: Update your payment information"

What to do with suspicious links:
1. Don't click it
2. Report the message
3. Block the sender
4. Delete the message
5. Tell a trusted adult if it's disturbing`,
            tips: ['Hover over links before clicking to see the real URL', 'If you\'re unsure, contact the company directly using a phone number or website you know is legitimate'],
            quiz: [
              {
                id: 'q1',
                question: 'What\'s a red flag for a suspicious message?',
                options: [
                  'A message from a friend',
                  'An urgent request to click a link or update account info',
                  'A birthday greeting',
                  'A normal notification',
                ],
                correct: 1,
                explanation: 'Urgent requests, especially to click links or provide information, are common phishing tactics.',
              },
              {
                id: 'q2',
                question: 'What should you do before clicking a link?',
                options: [
                  'Just click it',
                  'Hover over it to see where it actually goes',
                  'Click quickly before thinking about it',
                  'Share it with friends',
                ],
                correct: 1,
                explanation: 'Always verify where a link is going to before clicking. Hover over it or check the actual URL.',
              },
              {
                id: 'q3',
                question: 'If you receive a message claiming to be from your bank asking for your password, what should you do?',
                options: [
                  'Send your password',
                  'Banks never ask for passwords in messages; contact the bank directly using a number on your card',
                  'Click the link in the message',
                  'Share it with family',
                ],
                correct: 1,
                explanation: 'Legitimate organizations never ask for passwords via message or email. Always contact them directly.',
              },
            ],
          },
          {
            id: 'lesson-9',
            title: 'Course Assessment & Recap',
            duration: '20 min',
            videoId: null,
            content: `Congratulations on completing this module! Let's recap what you've learned and test your knowledge.

Topics covered:
• What digital safety is and why it matters
• Common online risks and prevention
• Understanding your digital footprint
• Creating strong passwords
• Two-factor authentication
• Recognizing suspicious activity
• Safe browsing practices
• Spotting phishing and scams

Key takeaways:
1. Digital safety is a habit, not a destination
2. Your personal information is valuable—protect it
3. Strong passwords and 2FA are essential
4. Trust your instincts when something feels wrong
5. Always have a trusted adult to talk to

You're now equipped with foundational digital safety knowledge. Remember:
• Share what you've learned with friends
• Update your passwords and enable 2FA
• Check your privacy settings
• Think before you post
• Stay curious and ask questions

Next steps:
• Complete the final assessment
• Continue with other courses
• Apply these skills every day
• Help others stay safe online`,
            tips: ['Safety is ongoing—keep learning and adapting to new threats', 'Teach others what you\'ve learned—the more people who are safe, the safer we all are'],
            quiz: [
              {
                id: 'q1',
                question: 'Digital safety is:',
                options: [
                  'Only for computer experts',
                  'A one-time action',
                  'An ongoing habit and practice',
                  'Not really necessary',
                ],
                correct: 2,
                explanation: 'Digital safety is about developing good habits and staying aware throughout your life online.',
              },
              {
                id: 'q2',
                question: 'What\'s the most important thing to protect?',
                options: [
                  'Your follower count',
                  'Your passwords and personal information',
                  'Your posting streak',
                  'Your likes and comments',
                ],
                correct: 1,
                explanation: 'Your passwords and personal information are your most valuable digital assets—protect them fiercely.',
              },
              {
                id: 'q3',
                question: 'If you\'re unsure about something online, you should:',
                options: [
                  'Click it anyway to see what happens',
                  'Talk to a trusted adult first',
                  'Post about it asking for advice from strangers',
                  'Ignore your instinct',
                ],
                correct: 1,
                explanation: 'Always trust your instincts and reach out to a trusted adult if something doesn\'t feel right.',
              },
            ],
          },
        ],
      },
    ],
  },
  // Continue with more courses (I'll add them in the next section)
];
