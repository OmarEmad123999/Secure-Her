import React, { useEffect, useMemo, useState, useCallback, useRef } from 'react';
import VideoPlayer from '../components/common/VideoPlayer';
import logo from '../assets/logo.png';

const STORAGE_KEY = 'secure-her-workshop-progress';

const tracks = [
  {
    id: 'track-1',
    title: 'Digital Safety Foundations',
    lessons: [
      {
        id: 't1-l1',
        title: 'How to Create Strong Passwords',
        videoId: 'aEmF3Iylvr4',
        explanation: 'A strong password is your first protection line online. It should be long, unique, and hard to guess. Never use your name, birthday, or simple patterns like "123456". Think of it like a locked door—stronger lock means stronger safety.',
        whatYouLearn: ['Create passwords that are hard to guess', 'Mix letters, numbers, and symbols safely', 'Remember strong passwords easily'],
        tip: 'Make your password at least 12 characters and avoid personal information.',
        quiz: [
          {
            q: 'What makes a password strong?',
            options: [
              'Using your birthday',
              'Long, unique, and mixing letters, numbers, symbols',
              'Using simple patterns like 123456',
              'Using your name'
            ],
            correct: 1,
            explanation: 'Strong passwords are long, unique, and include a mix of different character types to protect against hacking.'
          },
          {
            q: 'Which password is safest?',
            options: [
              'Password123',
              'MyName1990',
              'K7#mP$xQ2!nB8vL',
              '12345678'
            ],
            correct: 2,
            explanation: 'Passwords with random mixes of upper/lowercase, numbers, and symbols are much harder to crack.'
          },
          {
            q: 'When should you change your password?',
            options: [
              'Every year',
              'If you suspect it has been compromised',
              'Never, if it\'s strong enough',
              'Every week'
            ],
            correct: 1,
            explanation: 'Change your password immediately if you suspect someone has accessed it, or if there\'s a data breach.'
          }
        ]
      },
      {
        id: 't1-l2',
        title: 'What is Two-Factor Authentication (2FA)?',
        videoId: '0mvCeNsTa1g',
        explanation: '2FA adds an extra security step when logging in. Even if someone steals your password, they still need a code sent to your phone. This makes your accounts much harder to hack.',
        whatYouLearn: ['Understand how 2FA protects your accounts', 'Set up 2FA on your devices', 'Recognize 2FA prompts and respond safely'],
        tip: '2FA is like having a security guard check your ID twice before letting you in.',
        quiz: [
          {
            q: 'What does 2FA stand for?',
            options: [
              'Two-Factor Approval',
              'Two-Factor Authentication',
              'Two-Faucet Access',
              'Two-File Archive'
            ],
            correct: 1,
            explanation: '2FA (Two-Factor Authentication) requires two different methods to verify your identity.'
          },
          {
            q: 'If someone steals your password but you have 2FA, what happens?',
            options: [
              'They can log in immediately',
              'They still can\'t log in without the second factor code',
              'Your account is fully compromised',
              'Nothing, passwords don\'t matter'
            ],
            correct: 1,
            explanation: '2FA provides a second layer of security. Even with your password, they need the second factor (like a code from your phone) to access your account.'
          },
          {
            q: 'Which is an example of 2FA?',
            options: [
              'Using a long password',
              'Entering a code from your phone after your password',
              'Using the same password everywhere',
              'Writing down your password'
            ],
            correct: 1,
            explanation: 'A code from your phone is a second factor because it\'s something only you have access to.'
          }
        ]
      },
      {
        id: 't1-l3',
        title: 'Basic Online Safety Tips for Teens',
        videoId: 'yrln8nyVBLU',
        explanation: 'This lesson teaches simple habits like avoiding suspicious links, not sharing personal info, and being careful with strangers online. Small actions can prevent big risks.',
        whatYouLearn: ['Spot suspicious links and messages', 'Protect your personal information', 'Respond safely to unknown people online'],
        tip: 'If something feels off online, it probably is. Trust your instincts.',
        quiz: [
          {
            q: 'What should you do if you receive a message from an unknown person asking for personal info?',
            options: [
              'Answer all their questions to be friendly',
              'Ignore and block the message',
              'Share your phone number to help them',
              'Reply but give fake information'
            ],
            correct: 1,
            explanation: 'Never share personal information with people you don\'t know. The safest response is to ignore and block them.'
          },
          {
            q: 'What makes a link suspicious?',
            options: [
              'It\'s from a friend',
              'It has unusual spelling or misspelled company names',
              'All links are safe',
              'It\'s short'
            ],
            correct: 1,
            explanation: 'Suspicious links often have misspelled domain names or unusual URLs designed to trick you.'
          },
          {
            q: 'Who should you tell if something feels unsafe online?',
            options: [
              'Nobody, handle it alone',
              'A trusted adult like a parent, teacher, or counselor',
              'Tell the person doing it first',
              'Post about it on social media'
            ],
            correct: 1,
            explanation: 'Always reach out to a trusted adult if you\'re uncomfortable or concerned about something online.'
          }
        ]
      }
    ]
  },
  {
    id: 'track-2',
    title: 'Privacy & Personal Information',
    lessons: [
      {
        id: 't2-l1',
        title: 'Protect Personal Information Online',
        videoId: '6M8CMOq8VPo',
        explanation: 'Your personal data (phone, address, school) should never be shared with strangers online. Once leaked, it can be misused easily.',
        whatYouLearn: ['Identify what counts as personal information', 'Decide what\'s safe to share online', 'Protect your information from misuse'],
        tip: 'Think before you post: Would you want a stranger to know this?',
        quiz: [
          {
            q: 'Which is personal information you should never share?',
            options: [
              'Your favorite color',
              'Your full name, address, and phone number',
              'Your hobbies',
              'Your school sports team'
            ],
            correct: 1,
            explanation: 'Your full name, address, phone number, and identifying details should be kept private online.'
          },
          {
            q: 'Why is sharing your address online risky?',
            options: [
              'It\'s never risky',
              'Strangers could find you or know when you\'re home',
              'It helps people send you gifts',
              'Social media requires it'
            ],
            correct: 1,
            explanation: 'Sharing your address could allow people to locate you in real life, which is a safety risk.'
          },
          {
            q: 'Is it safe to share your birth date on social media?',
            options: [
              'Yes, everyone does it',
              'Only with close friends',
              'Better to be cautious; it can be used for identity theft',
              'Yes, it\'s just for birthday wishes'
            ],
            correct: 2,
            explanation: 'Birth dates are valuable personal data used in identity theft and account recovery scams.'
          }
        ]
      },
      {
        id: 't2-l2',
        title: 'Privacy Settings on Social Media',
        videoId: 'sMLVkBxke20',
        explanation: 'You can control who sees your posts and messages using privacy settings. Always adjust them to keep your account safe.',
        whatYouLearn: ['Find privacy settings on popular platforms', 'Make your account more private', 'Control who can contact you online'],
        tip: 'Your social media is like your home—lock the doors by using privacy settings.',
        quiz: [
          {
            q: 'What\'s the benefit of making your social media account private?',
            options: [
              'Nobody can see your posts',
              'Only approved friends can see your content',
              'Your account becomes deleted',
              'Posts disappear automatically'
            ],
            correct: 1,
            explanation: 'A private account means only people you approve can follow you and see your posts.'
          },
          {
            q: 'Should you let unknown people send you messages?',
            options: [
              'Yes, always reply to be friendly',
              'No, disable messages from non-followers if possible',
              'Yes, it doesn\'t matter',
              'Only on Mondays'
            ],
            correct: 1,
            explanation: 'Use privacy settings to limit who can message you to friends only.'
          },
          {
            q: 'How often should you check your privacy settings?',
            options: [
              'Never',
              'Every few months, as platforms update policies',
              'Only when something feels wrong',
              'Every day'
            ],
            correct: 1,
            explanation: 'Apps regularly change privacy features, so periodic check-ups help keep your account secure.'
          }
        ]
      },
      {
        id: 't2-l3',
        title: 'Digital Footprint Explained',
        videoId: 'dmQGq_FNBpE',
        explanation: 'Everything you do online leaves a trace. Even deleted posts may still exist. Always think before posting.',
        whatYouLearn: ['Understand what a digital footprint is', 'See how information spreads online', 'Make better choices about what you post'],
        tip: 'Your digital footprint is permanent—think of it as a tattoo, not a pencil mark.',
        quiz: [
          {
            q: 'What is a digital footprint?',
            options: [
              'Your actual feet on camera',
              'The trail of information you leave online through posts, likes, and searches',
              'A fake online profile',
              'Your password'
            ],
            correct: 1,
            explanation: 'Your digital footprint includes everything you do online—posts, comments, likes, searches, and more.'
          },
          {
            q: 'Can posts you delete still be found online?',
            options: [
              'No, deletion removes them completely',
              'Yes, screenshots and shares can keep them alive',
              'Only if you\'re famous',
              'Depends on the app'
            ],
            correct: 1,
            explanation: 'People can screenshot or share posts before you delete them, so deleted content may live on online.'
          },
          {
            q: 'Who might see your digital footprint?',
            options: [
              'Nobody',
              'Only your closest friends',
              'Future employers, universities, and strangers might find it',
              'Only your parents'
            ],
            correct: 2,
            explanation: 'Your online presence can be found by anyone with an internet connection, including people evaluating you for jobs or schools.'
          }
        ]
      }
    ]
  },
  {
    id: 'track-3',
    title: 'Social Media Awareness',
    lessons: [
      {
        id: 't3-l1',
        title: 'Staying Safe on Social Media',
        videoId: 'MB5VDIebMd8',
        explanation: 'Be careful with messages, friend requests, and links. Not everyone online is who they claim to be.',
        whatYouLearn: ['Verify people you interact with', 'Spot red flags in messages', 'Keep yourself safe on social platforms'],
        tip: 'Just because someone has a profile picture doesn\'t mean they\'re who they say they are.',
        quiz: [
          {
            q: 'What\'s a red flag when someone messages you?',
            options: [
              'They ask your name',
              'They ask for personal information or want to move conversation to private apps',
              'They say hello',
              'They have many followers'
            ],
            correct: 1,
            explanation: 'If someone pushes to move conversations away from public platforms or asks for personal information, it\'s suspicious.'
          },
          {
            q: 'Is it safe to click links from people you don\'t know?',
            options: [
              'Yes, always',
              'Only if they\'re your friend',
              'No, they could be phishing or malware links',
              'Yes, if they\'re short links'
            ],
            correct: 2,
            explanation: 'Links from unknown people could contain malware or phishing scams designed to steal your information.'
          },
          {
            q: 'What should you do if someone makes you uncomfortable on social media?',
            options: [
              'Ignore it and keep talking',
              'Respond rudely to stop them',
              'Block, report, and tell a trusted adult',
              'Post about them on your profile'
            ],
            correct: 2,
            explanation: 'Blocking and reporting users, plus telling a trusted adult, is the safest and smartest response.'
          }
        ]
      },
      {
        id: 't3-l2',
        title: 'Spot Fake Accounts',
        videoId: 'KdZvxxLsN3E',
        explanation: 'Fake accounts often have few posts, strange usernames, or suspicious behavior. Always verify before interacting.',
        whatYouLearn: ['Recognize signs of fake profiles', 'Verify accounts before trusting', 'Protect yourself from catfishing'],
        tip: 'Check the profile carefully—does it have real activity, or does it feel empty and suspicious?',
        quiz: [
          {
            q: 'What\'s a common sign of a fake account?',
            options: [
              'Has lots of followers and posts',
              'No profile picture or very few posts',
              'Follows many accounts',
              'Joined recently but acts like an old friend'
            ],
            correct: 1,
            explanation: 'Fake accounts often have minimal content, no real profile pictures, or suspicious activity patterns.'
          },
          {
            q: 'Should you accept friend requests from accounts with no profile picture?',
            options: [
              'Yes, everyone needs friends',
              'Be cautious—verify the account first',
              'Only on weekends',
              'Always accept to be nice'
            ],
            correct: 1,
            explanation: 'No profile picture is a red flag. Before accepting, check if you actually know the person.'
          },
          {
            q: 'What is catfishing?',
            options: [
              'Fishing for cats online',
              'Creating a fake profile to deceive someone',
              'A type of social media game',
              'Following too many people'
            ],
            correct: 1,
            explanation: 'Catfishing is when someone creates a fake identity to trick or deceive another person online.'
          }
        ]
      }
    ]
  },
  {
    id: 'track-4',
    title: 'Scams & Phishing Awareness',
    lessons: [
      {
        id: 't4-l1',
        title: 'Common Online Scams',
        videoId: 'k8UVnkh8i0c',
        explanation: 'Scammers trick users using fake offers or messages. Never trust deals that look "too good to be true".',
        whatYouLearn: ['Identify common scam types', 'Avoid falling for fake offers', 'Report scams to protect others'],
        tip: 'If it sounds too good to be true, it probably is.',
        quiz: [
          {
            q: 'What\'s a common online scam targeting teens?',
            options: [
              'Getting a job that pays $500/day for minimal work',
              'Being asked to verify your account with your password',
              'Both of the above',
              'Neither happens online'
            ],
            correct: 2,
            explanation: 'Both fake job offers and phishing attempts to steal passwords are common scams targeting teens.'
          },
          {
            q: 'If someone online wins you free money or prizes, what should you do?',
            options: [
              'Click immediately to claim it',
              'Be suspicious—it\'s usually a scam',
              'Tell all your friends about it',
              'Give them your bank details'
            ],
            correct: 1,
            explanation: 'Unsolicited prize or money offers online are almost always scams designed to steal information.'
          },
          {
            q: 'What information should you NEVER give out online?',
            options: [
              'Your favorite color',
              'Your password, PIN, or credit card number',
              'Your school name',
              'Your favorite song'
            ],
            correct: 1,
            explanation: 'Legitimate companies will never ask for passwords, PINs, or credit card numbers via message.'
          }
        ]
      },
      {
        id: 't4-l2',
        title: 'Recognizing Phishing Messages',
        videoId: 'iHetr8xTWIU',
        explanation: 'Phishing messages try to steal your passwords or data. Always check sender identity and avoid clicking unknown links.',
        whatYouLearn: ['Spot phishing emails and messages', 'Protect your passwords from thieves', 'Report phishing attempts'],
        tip: 'Check the sender\'s email carefully—scammers often use addresses that look almost real.',
        quiz: [
          {
            q: 'What is phishing?',
            options: [
              'Catching fish online',
              'Sending fake messages pretending to be a company to steal information',
              'A type of social media post',
              'Fishing in virtual ponds'
            ],
            correct: 1,
            explanation: 'Phishing is a scam where attackers pretend to be legitimate companies to trick you into revealing sensitive information.'
          },
          {
            q: 'A message says "Verify your account NOW or it will be closed." What should you do?',
            options: [
              'Click the link and enter your password',
              'Reply asking them to verify',
              'Ignore it and go directly to the official website to check',
              'Forward it to friends'
            ],
            correct: 2,
            explanation: 'Never click links in suspicious messages. Always go to the official website directly to verify account issues.'
          },
          {
            q: 'Which is a sign of a phishing email?',
            options: [
              'It\'s from your school',
              'It has misspelled company names or urgent language pressuring you',
              'It has your name',
              'It\'s from a real person'
            ],
            correct: 1,
            explanation: 'Phishing emails often have urgency, poor grammar, misspelled names, or fake addresses designed to pressure you into acting quickly.'
          }
        ]
      }
    ]
  },
  {
    id: 'track-5',
    title: 'Cyberbullying Awareness',
    lessons: [
      {
        id: 't5-l1',
        title: 'What is Cyberbullying?',
        videoId: 'tfKDzJ63DsY',
        explanation: 'Cyberbullying includes insults, threats, or harassment online. It can affect mental health seriously.',
        whatYouLearn: ['Understand what cyberbullying looks like', 'Know it\'s not your fault', 'Learn how to respond safely'],
        tip: 'Cyberbullying is never okay, and you don\'t have to face it alone.',
        quiz: [
          {
            q: 'What is cyberbullying?',
            options: [
              'Disagreeing with someone online',
              'Repeated harassment, insults, or threats made online',
              'Following someone on social media',
              'Commenting on someone\'s post'
            ],
            correct: 1,
            explanation: 'Cyberbullying is repeated, intentional harassment designed to hurt someone emotionally.'
          },
          {
            q: 'Can cyberbullying affect your mental health?',
            options: [
              'No, it\'s not real',
              'Only if you\'re weak',
              'Yes, it can cause anxiety, depression, and low self-worth',
              'Only famous people experience it'
            ],
            correct: 2,
            explanation: 'Cyberbullying can deeply hurt your mental health and self-esteem. It\'s a real, serious problem.'
          },
          {
            q: 'If you\'re being cyberbullied, whose fault is it?',
            options: [
              'Always the victim\'s fault',
              'Never the victim\'s fault—it\'s the bully\'s choice',
              'Everyone\'s fault equally',
              'The victim should have expected it'
            ],
            correct: 1,
            explanation: 'Cyberbullying is NEVER the victim\'s fault. The bully is responsible for their hurtful actions.'
          }
        ]
      },
      {
        id: 't5-l2',
        title: 'How to Respond Safely',
        videoId: 'zhwCjoyKzSQ',
        explanation: 'Do not respond emotionally. Block, report, and talk to someone you trust immediately.',
        whatYouLearn: ['Respond safely without making it worse', 'Document and report bullying', 'Get support from trusted adults'],
        tip: 'Your safety comes first. Don\'t try to fight back online—tell an adult instead.',
        quiz: [
          {
            q: 'What\'s the BEST response to cyberbullying?',
            options: [
              'Reply with mean comments to fight back',
              'Ignore it and hope it goes away',
              'Block the person, document it, and tell a trusted adult',
              'Post about it on social media'
            ],
            correct: 2,
            explanation: 'Blocking, reporting, and telling a trusted adult is the safest and most effective response.'
          },
          {
            q: 'Should you save mean messages sent to you?',
            options: [
              'No, delete them immediately',
              'Yes, screenshot or save them as evidence',
              'Only if they\'re really mean',
              'No, it makes you sad'
            ],
            correct: 1,
            explanation: 'Save screenshots of bullying messages—they\'re evidence you can show to trusted adults or report to platforms.'
          },
          {
            q: 'Who can help you if you\'re being cyberbullied?',
            options: [
              'Nobody can help',
              'Parents, teachers, counselors, and school administration',
              'Only your friends',
              'You have to handle it alone'
            ],
            correct: 1,
            explanation: 'Trusted adults like parents, teachers, and counselors can help you report, respond, and stay safe.'
          }
        ]
      }
    ]
  },
  {
    id: 'track-6',
    title: 'Confidence & Healthy Boundaries',
    lessons: [
      {
        id: 't6-l1',
        title: 'Setting Online Boundaries',
        videoId: 'pC5FtPX6Ngg',
        explanation: 'Boundaries help you control what you accept online and protect your emotional comfort.',
        whatYouLearn: ['Understand what healthy boundaries are', 'Set boundaries with people online', 'Say no without feeling guilty'],
        tip: 'Boundaries aren\'t rude—they\'re self-care and self-respect.',
        quiz: [
          {
            q: 'What is an online boundary?',
            options: [
              'Something that makes you lonely',
              'A limit you set on what behavior you will accept online',
              'A way to be mean to others',
              'Something old people do'
            ],
            correct: 1,
            explanation: 'A healthy boundary is a rule you set to protect yourself and control your online experience.'
          },
          {
            q: 'Is it okay to say no to something that makes you uncomfortable online?',
            options: [
              'No, you have to be nice',
              'Yes, absolutely—protecting yourself is always okay',
              'Only sometimes',
              'Never, that\'s selfish'
            ],
            correct: 1,
            explanation: 'You have every right to say no to anything that makes you uncomfortable, and that\'s not rude—it\'s healthy.'
          },
          {
            q: 'If a friend keeps sharing your posts without permission, what\'s a healthy boundary?',
            options: [
              'Stop being their friend',
              'Ask them to stop, and if they don\'t, limit what they see',
              'Post more so they have more to share',
              'Never post again'
            ],
            correct: 1,
            explanation: 'Communicate your boundary first, then take action like privacy settings if they don\'t respect it.'
          }
        ]
      },
      {
        id: 't6-l2',
        title: 'Building Confidence Online',
        videoId: 'l_NYrWqUR40',
        explanation: 'Confidence means expressing yourself safely without fear of negativity.',
        whatYouLearn: ['Express yourself authentically online', 'Handle criticism kindly', 'Build self-worth beyond likes and comments'],
        tip: 'Your worth is not determined by likes. You are valuable just as you are.',
        quiz: [
          {
            q: 'What\'s real confidence online?',
            options: [
              'Having lots of followers',
              'Getting many likes',
              'Expressing yourself authentically despite potential criticism',
              'Never posting anything risky'
            ],
            correct: 2,
            explanation: 'Real confidence is being yourself online, even if not everyone will like or agree with you.'
          },
          {
            q: 'If someone posts a mean comment, what\'s a confident response?',
            options: [
              'Delete the comment immediately without reading',
              'Reply with something meaner',
              'Recognize it\'s their opinion, not a fact about you, and move on',
              'Stop posting forever'
            ],
            correct: 2,
            explanation: 'Confident people know that one mean comment doesn\'t define them and don\'t need to respond.'
          },
          {
            q: 'Should your self-worth depend on social media likes?',
            options: [
              'Yes, that\'s what matters',
              'Only on weekends',
              'No—your value comes from who you are, not metrics',
              'Yes, that\'s how people measure success'
            ],
            correct: 2,
            explanation: 'Your worth as a person is intrinsic and not measured by social media engagement.'
          }
        ]
      },
      {
        id: 't6-l3',
        title: 'Saying No Online Safely',
        videoId: 'fgd-osFId00',
        explanation: 'You always have the right to say no to anything uncomfortable online.',
        whatYouLearn: ['Practice saying no politely', 'Know you don\'t owe anyone', 'Protect yourself from pressure'],
        tip: '"No" is a complete sentence. You don\'t need to explain or justify it.',
        quiz: [
          {
            q: 'Someone online asks to send you explicit images. What should you do?',
            options: [
              'Say yes to be nice',
              'Say no firmly and block them',
              'Ignore and maybe they\'ll go away',
              'Ask why they\'re asking'
            ],
            correct: 1,
            explanation: 'Say no firmly and immediately block anyone asking for inappropriate content. This is not negotiable.'
          },
          {
            q: 'Do you need to explain why you\'re saying no to something?',
            options: [
              'Yes, always explain',
              'Only if they ask',
              'No, "no" is enough—you don\'t owe an explanation',
              'Yes, or they\'ll be mad'
            ],
            correct: 2,
            explanation: 'You don\'t owe anyone an explanation. "No" is a complete, valid response.'
          },
          {
            q: 'If a friend pressures you to do something online you don\'t want to do, is it okay to say no?',
            options: [
              'No, you\'ll lose the friendship',
              'Yes, always—true friends respect your boundaries',
              'Only if they ask nicely',
              'No, you have to go along'
            ],
            correct: 1,
            explanation: 'True friends respect your boundaries. If they don\'t, that\'s not a healthy friendship.'
          }
        ]
      }
    ]
  }
];

const badgeRules = [
  { key: 'Safety Explorer', threshold: 1 },
  { key: 'Privacy Protector', threshold: 3 },
  { key: 'Cyber Awareness Starter', threshold: 5 },
  { key: 'Confidence Builder', threshold: 8 },
  { key: 'Digital Safety Champion', threshold: 12 },
];

export function WorkshopAcademyPage() {
  const [completedLessons, setCompletedLessons] = useState([]);
  const [lastVisited, setLastVisited] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [uiState, setUiState] = useState('list'); // 'list', 'preview', 'video', 'quiz', 'quizResults'
  const [quizAnswers, setQuizAnswers] = useState({});
  const [certificateName, setCertificateName] = useState('');
  const contentContainerRef = useRef(null);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setCompletedLessons(parsed.completedLessons || []);
        setLastVisited(parsed.lastVisited || null);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ completedLessons, lastVisited }));
  }, [completedLessons, lastVisited]);

  // Smooth scroll to content container when state changes
  useEffect(() => {
    if (uiState !== 'list' && contentContainerRef.current) {
      setTimeout(() => {
        contentContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    }
  }, [uiState]);

  const totalLessons = useMemo(() => tracks.reduce((s, t) => s + t.lessons.length, 0), []);
  const progress = Math.round((completedLessons.length / totalLessons) * 100 || 0);

  const earnedBadges = useMemo(
    () => badgeRules.map((b) => ({ ...b, earned: completedLessons.length >= b.threshold })),
    [completedLessons]
  );

  const currentTrack = useMemo(
    () => tracks.find((track) => selectedLesson && track.lessons.some((lesson) => lesson.id === selectedLesson.id)),
    [selectedLesson]
  );

  const currentTrackLessons = currentTrack?.lessons || [];

  const activeLessonIndex = selectedLesson
    ? currentTrackLessons.findIndex((lesson) => lesson.id === selectedLesson.id)
    : -1;

  const nextLesson = currentTrackLessons[activeLessonIndex + 1] || null;

  const handleSelectLesson = useCallback((lesson) => {
    setSelectedLesson(lesson);
    setActiveVideoId(lesson.videoId);
    setUiState('preview');
    setLastVisited(lesson.id);
    setQuizAnswers({});
  }, []);

  const handlePlaylistSelectLesson = useCallback((lesson) => {
    setSelectedLesson(lesson);
    setActiveVideoId(lesson.videoId);
    setUiState('video');
    setLastVisited(lesson.id);
    setQuizAnswers({});
  }, []);

  const handleNextLesson = useCallback(() => {
    if (!nextLesson) return;
    setSelectedLesson(nextLesson);
    setActiveVideoId(nextLesson.videoId);
    setUiState('video');
    setLastVisited(nextLesson.id);
    setQuizAnswers({});
  }, [nextLesson]);

  const handleStartLesson = useCallback(() => {
    if (selectedLesson) {
      setActiveVideoId(selectedLesson.videoId);
    }
    setUiState('video');
  }, [selectedLesson]);

  const handleFinishVideo = useCallback(() => {
    setUiState('quiz');
  }, []);

  const handleQuizAnswer = useCallback((questionIndex, optionIndex) => {
    setQuizAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  }, []);

  const handleSubmitQuiz = useCallback(() => {
    if (!selectedLesson) return;
    const correct = selectedLesson.quiz.filter((q, idx) => quizAnswers[idx] === q.correct).length;
    if (correct >= 2) {
      if (!completedLessons.includes(selectedLesson.id)) {
        setCompletedLessons((prev) => [...prev, selectedLesson.id]);
      }
    }
    setUiState('quizResults');
  }, [selectedLesson, quizAnswers, completedLessons]);

  const handleContinueNext = useCallback(() => {
    setSelectedLesson(null);
    setActiveVideoId(null);
    setUiState('list');
    setQuizAnswers({});
  }, []);

  const downloadCertificate = async () => {
    if (!certificateName || certificateName.trim().length < 3) return;
    if (completedLessons.length < totalLessons) return; // Can only download if all lessons completed
    const id = `SH-2026-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    try {
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');

      const el = document.getElementById('certificate-preview');
      const canvas = await html2canvas(el, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: [792, 612] });
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, (612 - pdfHeight) / 2, pdfWidth, pdfHeight);
      pdf.save(`SecureHer-Certificate-${certificateName.replace(/\s+/g, '_')}.pdf`);
    } catch (e) {
      console.error('Certificate export failed', e);
    }
  };

  return (
    <div className="space-y-20">
      {/* HERO SECTION - Always Visible */}
      <section className="bg-background py-20 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
                    <aside className="space-y-6">
                      <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm">
                        <p className="text-sm uppercase tracking-[0.24em] text-secondary/80">Course Player</p>
                        <div className="mt-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-secondary/70">Currently watching</p>
                          <p className="mt-3 font-semibold text-text-primary">{selectedLesson.title}</p>
                          <p className="mt-2 text-sm text-text-secondary line-clamp-3">
                            {selectedLesson.explanation}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-[2rem] border border-border bg-white p-4 shadow-sm">
                        <div className="overflow-hidden rounded-[1.75rem] bg-black">
                          <img
                            src={`https://img.youtube.com/vi/${activeVideoId || selectedLesson.videoId}/hqdefault.jpg`}
                            alt={selectedLesson.title}
                            className="w-full h-full object-cover aspect-video"
                          />
                        </div>

                        <div className="mt-5 space-y-3">
                          <p className="text-sm font-semibold text-text-primary">Lesson preview</p>
                          <p className="text-xs text-text-secondary">Main player remains the only active playback container.</p>
                        </div>

                        <div className="mt-5 space-y-3">
                          {currentTrackLessons.map((lesson) => {
                            const isActive = lesson.id === selectedLesson.id;
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => handlePlaylistSelectLesson(lesson)}
                                className={`w-full rounded-[1.75rem] border p-4 text-left transition-all duration-200 ${
                                  isActive
                                    ? 'border-primary bg-primary/10 shadow-[0_20px_50px_rgba(108,99,255,0.12)] scale-[1.01]'
                                    : 'border-border bg-surface hover:border-primary hover:bg-white'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className={`font-semibold ${isActive ? 'text-primary' : 'text-text-primary'}`}>
                                      {lesson.title}
                                    </p>
                                    <p className="mt-2 text-xs text-text-secondary">{lesson.duration || '10:00'}</p>
                                  </div>
                                  {isActive && (
                                    <span className="rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">
                                      Watching
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {nextLesson && (
                          <button
                            onClick={handleNextLesson}
                            className="mt-5 w-full rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5"
                          >
                            Next Lesson: {nextLesson.title}
                          </button>
                        )}
                      </div>
                    </aside>

            {/* CONTENT SWAPPER - Fade transitions between states */}
            <div className="transition-opacity duration-200">
              {/* LIST VIEW */}
              {uiState === 'list' && (
                <div className="animate-fade-in">
                  <div className="grid gap-6">
                    {tracks.map((track) => {
                      const trackProgress = track.lessons.filter((l) => completedLessons.includes(l.id)).length;
                      const trackPercent = Math.round((trackProgress / track.lessons.length) * 100);

                      return (
                        <div
                          key={track.id}
                          className="rounded-[2rem] border border-border bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                        >
                          <div className="flex items-start justify-between mb-6">
                            <div>
                              <h3 className="text-2xl font-semibold text-text-primary">{track.title}</h3>
                              <p className="mt-2 text-text-secondary">
                                {trackProgress} of {track.lessons.length} lessons completed
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-semibold text-primary">{trackPercent}%</p>
                            </div>
                          </div>

                          <div className="mb-6 h-2 w-full rounded-full bg-surface overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-primary to-secondary transition-width"
                              style={{ width: `${trackPercent}%` }}
                            />
                          </div>

                          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {track.lessons.map((lesson) => {
                              const isCompleted = completedLessons.includes(lesson.id);

                              return (
                                <button
                                  key={lesson.id}
                                  onClick={() => handleSelectLesson(lesson)}
                                  className="group rounded-[1.75rem] border border-border bg-surface p-5 text-left transition-all duration-200 hover:border-primary/50 hover:-translate-y-1 hover:shadow-md"
                                >
                                  <div className="flex items-start justify-between gap-3 mb-3">
                                    <div className="flex-1">
                                      <p className="font-semibold text-text-primary line-clamp-2 group-hover:text-primary transition-colors">
                                        {lesson.title}
                                      </p>
                                      <p className="mt-2 text-sm text-text-secondary line-clamp-1">
                                        {lesson.explanation.slice(0, 60)}...
                                      </p>
                                    </div>
                                    <div
                                      className={`rounded-full px-3 py-1 text-xs font-semibold flex-shrink-0 ${
                                        isCompleted
                                          ? 'bg-primary text-white'
                                          : 'bg-white border border-border text-text-secondary'
                                      }`}
                                    >
                                      {isCompleted ? '✓' : 'Start'}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                                    <span className="inline-block rounded-full bg-primary/10 px-2 py-1 text-primary">
                                      {lesson.whatYouLearn.length} lessons
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* PREVIEW STATE */}
              {uiState === 'preview' && selectedLesson && (
                <div className="animate-fade-in">
                  <button
                    onClick={() => {
                      setSelectedLesson(null);
                      setUiState('list');
                    }}
                    className="mb-6 text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    ← Back to lessons
                  </button>

                  <div className="grid gap-8 lg:grid-cols-[1fr_0.5fr] items-start">
                    <div className="rounded-[2rem] border border-border bg-white p-8 md:p-10 shadow-[0_30px_80px_rgba(124,92,252,0.12)]">
                      <div className="space-y-6">
                        <div>
                          <p className="text-sm uppercase tracking-[0.24em] text-secondary/70">Lesson Preview</p>
                          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-text-primary leading-tight">
                            {selectedLesson.title}
                          </h2>
                        </div>

                        <div className="rounded-[1.75rem] bg-secondary/5 p-6 border border-secondary/10">
                          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary mb-3">
                            What You'll Learn
                          </p>
                          <ul className="space-y-2">
                            {selectedLesson.whatYouLearn.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-text-primary">
                                <span className="text-primary mt-1">✓</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-3">
                          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary/70">
                            This lesson helps you
                          </p>
                          <p className="text-base leading-relaxed text-text-secondary">
                            {selectedLesson.explanation}
                          </p>
                        </div>

                        <div className="flex gap-3 pt-4">
                          <button
                            onClick={handleStartLesson}
                            className="flex-1 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                          >
                            Start Lesson →
                          </button>
                        </div>
                      </div>
                    </div>

                    <aside className="space-y-6">
                      <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm">
                        <p className="text-sm uppercase tracking-[0.24em] text-secondary/80">Course Player</p>
                        <div className="mt-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-secondary/70">Currently watching</p>
                          <p className="mt-3 font-semibold text-text-primary">{selectedLesson.title}</p>
                          <p className="mt-2 text-sm text-text-secondary line-clamp-3">
                            {selectedLesson.explanation}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-[2rem] border border-border bg-white p-4 shadow-sm">
                        <div className="overflow-hidden rounded-[1.75rem] bg-black">
                          <img
                            src={`https://img.youtube.com/vi/${selectedLesson.videoId}/hqdefault.jpg`}
                            alt={selectedLesson.title}
                            className="w-full h-full object-cover aspect-video"
                          />
                        </div>

                        <div className="mt-5 space-y-3">
                          <p className="text-sm font-semibold text-text-primary">Lesson preview</p>
                          <p className="text-xs text-text-secondary">Sidebar is selection-only; the main player will be the only active video.</p>
                        </div>

                        <div className="mt-5 space-y-3">
                          {currentTrackLessons.map((lesson) => {
                            const isActive = lesson.id === selectedLesson.id;
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => handlePlaylistSelectLesson(lesson)}
                                className={`w-full rounded-[1.75rem] border p-4 text-left transition-all duration-200 ${
                                  isActive
                                    ? 'border-primary bg-primary/10 shadow-[0_20px_50px_rgba(108,99,255,0.12)] scale-[1.01]'
                                    : 'border-border bg-surface hover:border-primary hover:bg-white'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className={`font-semibold ${isActive ? 'text-primary' : 'text-text-primary'}`}>
                                      {lesson.title}
                                    </p>
                                    <p className="mt-2 text-xs text-text-secondary">{lesson.duration || '10:00'}</p>
                                  </div>
                                  {isActive && (
                                    <span className="rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">
                                      Watching
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {nextLesson && (
                          <button
                            onClick={handleNextLesson}
                            className="mt-5 w-full rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5"
                          >
                            Next Lesson: {nextLesson.title}
                          </button>
                        )}
                      </div>
                    </aside>
                  </div>
                </div>
              )}

              {/* VIDEO STATE */}
              {uiState === 'video' && selectedLesson && (
                <div className="animate-fade-in">
                  <button
                    onClick={() => setUiState('preview')}
                    className="mb-6 text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    ← Back
                  </button>

                  <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] items-start">
                    <div className="rounded-[2rem] border border-border bg-white p-8 md:p-10 shadow-[0_30px_80px_rgba(124,92,252,0.12)]">
                      <div className="space-y-6">
                        <div>
                          <p className="text-sm uppercase tracking-[0.24em] text-secondary/70">Now watching</p>
                          <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-text-primary">
                            {selectedLesson.title}
                          </h2>
                        </div>

                        <VideoPlayer
                          key={activeVideoId || selectedLesson.videoId}
                          videoId={activeVideoId || selectedLesson.videoId}
                          title={selectedLesson.title}
                          autoPlay
                        />

                        <div className="rounded-[1.75rem] bg-surface p-6 space-y-4">
                          <p className="text-sm uppercase tracking-[0.2em] text-secondary/70">About this lesson</p>
                          <p className="text-base leading-relaxed text-text-secondary">{selectedLesson.explanation}</p>
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={handleFinishVideo}
                            className="flex-1 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                          >
                            Take Quiz →
                          </button>
                        </div>
                      </div>
                    </div>

                    <aside className="space-y-6">
                      <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm">
                        <p className="text-sm uppercase tracking-[0.24em] text-secondary/80">Course Player</p>
                        <div className="mt-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-secondary/70">Currently watching</p>
                          <p className="mt-3 font-semibold text-text-primary">{selectedLesson.title}</p>
                          <p className="mt-2 text-sm text-text-secondary line-clamp-3">
                            {selectedLesson.explanation}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-[2rem] border border-border bg-white p-4 shadow-sm">
                        <div className="overflow-hidden rounded-[1.75rem] bg-black">
                          <img
                            src={`https://img.youtube.com/vi/${selectedLesson.videoId}/hqdefault.jpg`}
                            alt={selectedLesson.title}
                            className="w-full h-full object-cover aspect-video"
                          />
                        </div>

                        <div className="mt-5 space-y-3">
                          <p className="text-sm font-semibold text-text-primary">Lesson preview</p>
                          <p className="text-xs text-text-secondary">Sidebar is selection-only; the main player will be the only active video.</p>
                        </div>

                        <div className="mt-5 space-y-3">
                          {currentTrackLessons.map((lesson) => {
                            const isActive = lesson.id === selectedLesson.id;
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => handlePlaylistSelectLesson(lesson)}
                                className={`w-full rounded-[1.75rem] border p-4 text-left transition-all duration-200 ${
                                  isActive
                                    ? 'border-primary bg-primary/10 shadow-[0_20px_50px_rgba(108,99,255,0.12)] scale-[1.01]'
                                    : 'border-border bg-surface hover:border-primary hover:bg-white'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className={`font-semibold ${isActive ? 'text-primary' : 'text-text-primary'}`}>
                                      {lesson.title}
                                    </p>
                                    <p className="mt-2 text-xs text-text-secondary">{lesson.duration || '10:00'}</p>
                                  </div>
                                  {isActive && (
                                    <span className="rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">
                                      Watching
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {nextLesson && (
                          <button
                            onClick={handleNextLesson}
                            className="mt-5 w-full rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5"
                          >
                            Next Lesson: {nextLesson.title}
                          </button>
                        )}
                      </div>
                    </aside>
                  </div>
                </div>
              )}

              {/* QUIZ STATE */}
              {uiState === 'quiz' && selectedLesson && (
                <div className="animate-fade-in">
                  <button
                    onClick={() => setUiState('video')}
                    className="mb-6 text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    ← Back
                  </button>

                  <div className="max-w-2xl mx-auto rounded-[2rem] border border-border bg-white p-8 md:p-10 shadow-[0_30px_80px_rgba(124,92,252,0.12)]">
                    <div className="mb-8">
                      <p className="text-sm uppercase tracking-[0.24em] text-secondary/70">Quick Quiz</p>
                      <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-text-primary">
                        Check your learning
                      </h2>
                      <p className="mt-2 text-text-secondary">Answer these 3 quick questions about the lesson.</p>
                    </div>

                    <div className="space-y-8">
                      {selectedLesson.quiz.map((q, qIdx) => (
                        <div key={qIdx} className="rounded-[1.75rem] border border-border p-6 bg-surface">
                          <p className="font-semibold text-text-primary mb-4">{q.q}</p>
                          <div className="space-y-3">
                            {q.options.map((opt, oIdx) => (
                              <button
                                key={oIdx}
                                onClick={() => handleQuizAnswer(qIdx, oIdx)}
                                className={`w-full text-left rounded-lg border p-3 transition-all duration-150 ${
                                  quizAnswers[qIdx] === oIdx
                                    ? 'border-primary bg-primary/10 text-primary font-semibold'
                                    : 'border-border text-text-primary hover:border-primary/50'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 transition-all ${
                                      quizAnswers[qIdx] === oIdx
                                        ? 'bg-primary text-white'
                                        : 'border border-border'
                                    }`}
                                  >
                                    {quizAnswers[qIdx] === oIdx && '✓'}
                                  </div>
                                  <span>{opt}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={handleSubmitQuiz}
                      disabled={Object.keys(quizAnswers).length < selectedLesson.quiz.length}
                      className="mt-8 w-full rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Submit Quiz
                    </button>
                  </div>
                </div>
              )}

              {/* QUIZ RESULTS STATE */}
              {uiState === 'quizResults' && selectedLesson && (
                <div className="animate-fade-in">
                  <div className="max-w-2xl mx-auto rounded-[2rem] border border-border bg-white p-8 md:p-10 shadow-[0_30px_80px_rgba(124,92,252,0.12)]">
                    <div className="text-center space-y-6">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-secondary/70">Results</p>
                        <h2 className="mt-2 text-3xl font-semibold text-text-primary">Great job!</h2>
                      </div>

                      <div className="rounded-[1.75rem] bg-secondary/5 border border-secondary/10 p-8">
                        {selectedLesson.quiz.map((q, idx) => (
                          <div key={idx} className="mb-6 last:mb-0">
                            <p className="text-sm font-semibold text-text-primary mb-3">{q.q}</p>
                            <div className="text-left rounded-lg bg-white border border-border p-4 mb-2">
                              <p className="text-sm text-text-secondary">Your answer:</p>
                              <p className="text-text-primary font-semibold">{q.options[quizAnswers[idx]]}</p>
                            </div>
                            {quizAnswers[idx] === q.correct ? (
                              <div className="text-left text-sm text-primary font-semibold">✓ Correct!</div>
                            ) : (
                              <div className="text-left text-sm">
                                <p className="text-text-secondary">Correct answer:</p>
                                <p className="text-primary font-semibold">{q.options[q.correct]}</p>
                                <p className="mt-2 text-text-secondary text-xs">{q.explanation}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={handleContinueNext}
                        className="w-full rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        Back to Lessons
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        </section>

      {/* ACHIEVEMENTS & CERTIFICATE */}
      <section className="bg-gradient-to-b from-white via-background to-background py-20 md:py-28">
        <div className="container-base px-6 md:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Badges */}
            <div className="rounded-[2rem] border border-border bg-white p-8 shadow-sm">
              <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">Achievements</p>
                <h3 className="mt-2 text-2xl font-semibold text-text-primary">Your badges</h3>
              </div>

              <div className="space-y-4">
                {earnedBadges.map((badge) => (
                  <div
                    key={badge.key}
                    className={`rounded-[1.75rem] p-5 transition-all duration-200 ${
                      badge.earned
                        ? 'bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20'
                        : 'bg-surface border border-border'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-text-primary">{badge.key}</p>
                        <p className="mt-1 text-sm text-text-secondary">
                          {badge.earned ? 'Earned!' : `Unlock at ${badge.threshold} lessons`}
                        </p>
                      </div>
                      <div
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          badge.earned
                            ? 'bg-primary text-white'
                            : 'bg-text-secondary/10 text-text-secondary'
                        }`}
                      >
                        {badge.earned ? '✓' : 'Locked'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificate */}
            <div className="rounded-[2rem] border border-border bg-white p-8 shadow-sm">
              <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-secondary/70">Certificate</p>
                <h3 className="mt-2 text-2xl font-semibold text-text-primary">
                  {completedLessons.length === totalLessons ? 'Download your certificate' : 'Unlock at 100%'}
                </h3>
              </div>

              <div className="space-y-4">
                <input
                  value={certificateName}
                  onChange={(e) => setCertificateName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-border p-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  disabled={completedLessons.length < totalLessons}
                />

                <div
                  id="certificate-preview"
                  className="rounded-lg border border-border p-6 bg-gradient-to-br from-primary/5 to-secondary/5 space-y-3 text-center"
                >
                  <img src={logo} alt="logo" className="h-10 mx-auto" />
                  <p className="text-sm text-secondary">Secure Her</p>
                  <p className="text-lg font-bold text-text-primary">Digital Safety Certificate</p>
                  <p className="text-base font-semibold text-text-primary">{certificateName || 'Your Name'}</p>
                  <p className="text-sm text-text-secondary">Completion Date: {new Date().toLocaleDateString()}</p>
                  <p className="text-xs text-text-secondary">Certificate ID: SH-2026-{Math.random().toString(36).slice(2, 8).toUpperCase()}</p>
                  <div className="border-t border-border pt-3 mt-3">
                    <p className="text-xs text-text-secondary">Secure Her Team</p>
                  </div>
                </div>

                <button
                  onClick={downloadCertificate}
                  disabled={completedLessons.length < totalLessons || !certificateName.trim()}
                  className="w-full rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Download Certificate PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WorkshopAcademyPage;
