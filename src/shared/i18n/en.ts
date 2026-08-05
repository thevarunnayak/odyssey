import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  common: {
    continue: 'Continue',
    skip: 'Skip',
    cancel: 'Cancel',
    back: 'Back',
    next: 'Next',
    done: 'Done',
    selectedCountOfMax: 'Selected: {{count}} of {{max}}',
    stepCount: 'Step {{current}} of {{total}}',
  },
  splash: {
    brandName: 'ODYSSEY',
    tagline: 'Turn your goals into adventures.',
  },
  auth: {
    welcomeTitle: 'ODYSSEY',
    welcomeTagline: 'Turn your goals into adventures.',
    welcomeDescription:
      'Transform your long-term life goals into actionable quests. Build momentum, track your growth, and unlock your potential.',
    getStarted: 'Get Started',
    alreadyHaveAccount: 'I already have an account',
    dontHaveAccount: "Don't have an account?",
    signInTitle: 'Welcome Back',
    signInSubtitle: 'Choose your preferred sign in method to continue.',
    emailLabel: 'Email Address',
    emailPlaceholder: 'explorer@odyssey.app',
    passwordLabel: 'Password',
    passwordPlaceholder: '••••••••',
    forgotPassword: 'Forgot Password?',
    signInButton: 'Sign In',
    sendOtpButton: 'Send OTP Code',
    otpTabHelper: 'We will send a 6-digit verification code to your email.',
    signUpTitle: 'Begin Your Journey',
    signUpSubtitle: 'Create an account to start turning your goals into adventures.',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Alex Explorer',
    confirmPasswordLabel: 'Confirm Password',
    passwordHelper: 'Must be 8+ chars with 1 uppercase and 1 number',
    createAccountButton: 'Create Account',
    forgotPasswordTitle: 'Reset Password',
    forgotPasswordSubtitle: 'Enter your account email to receive reset instructions.',
    sendResetLink: 'Send Reset Link',
    instructionsSentTitle: 'Instructions Sent!',
    instructionsSentText:
      'We have sent a password reset link to {{email}}. Please check your inbox.',
    backToSignIn: 'Back to Sign In',
    verifyOtpTitle: 'Enter OTP Code',
    verifyOtpSubtitle: "We've sent a 6-digit verification code to your email.",
    sentTo: 'Sent to {{email}}',
    resendCodeIn: 'Resend code in {{time}}',
    didntReceiveCode: "Didn't receive code?",
    resendCode: 'Resend Code',
    sending: 'Sending...',
    verifyButton: 'Verify Code',
  },
  validation: {
    requiredEmail: 'Email is required',
    invalidEmail: 'Please enter a valid email address',
    requiredPassword: 'Password is required',
    fullNameMin: 'Full name must be at least 2 characters',
    fullNameMax: 'Full name is too long',
    weakPasswordLength: 'Password must be at least 8 characters',
    weakPasswordUppercase: 'Password must contain at least one uppercase letter',
    weakPasswordNumber: 'Password must contain at least one number',
    confirmPasswordRequired: 'Please confirm your password',
    passwordsMismatch: 'Passwords do not match',
    otpDigits: 'Verification code must be 6 digits',
    otpNumbersOnly: 'Verification code must contain only numbers',
  },
  errors: {
    unexpected: 'An unexpected error occurred. Please try again later.',
    network: 'Network connection error. Please check your internet connection and try again.',
    failedToFetch:
      'Unable to connect to Supabase backend. Please ensure EXPO_PUBLIC_SUPABASE_URL in your .env.local has your real Supabase URL and restart the app server.',
    invalidCredentials: 'Invalid email or password. Please check your credentials and try again.',
    userAlreadyExists: 'An account with this email address already exists. Try signing in instead.',
    weakPassword: 'Your password is too weak. Please choose a stronger password.',
    emailNotConfirmed:
      'Your email has not been verified yet. Please check your inbox for the verification link.',
    invalidOtp: 'Invalid or expired verification code. Please request a new code.',
    tooManyAttempts: 'Too many verification attempts. Please wait a moment before trying again.',
    userNotFound: 'No account found with this email address. Try signing up instead.',
  },
  onboarding: {
    step1: {
      title: 'What adventure are you ready to begin?',
      subtitle:
        "Choose up to three areas you'd like to grow. We'll personalize your journey around your choices.",
      toastMax: '⚠️ You can choose up to three adventures.',
      options: {
        health_fitness: {
          title: 'Health & Fitness',
          description: 'Build strength and healthy habits.',
        },
        learning_knowledge: {
          title: 'Learning & Knowledge',
          description: 'Grow your knowledge every day.',
        },
        career_growth: {
          title: 'Career Growth',
          description: 'Unlock your professional potential.',
        },
        personal_finance: {
          title: 'Personal Finance',
          description: 'Build wealth and financial freedom.',
        },
        reading: {
          title: 'Reading',
          description: 'Explore new worlds and ideas.',
        },
        creativity: {
          title: 'Creativity',
          description: 'Express yourself through art and ideas.',
        },
        relationships: {
          title: 'Relationships',
          description: 'Deepen connections with loved ones.',
        },
        mindfulness: {
          title: 'Mindfulness',
          description: 'Find calm and mental clarity.',
        },
        better_daily_life: {
          title: 'Better Daily Life',
          description: 'Master routines and daily habits.',
        },
        build_business: {
          title: 'Build a Business',
          description: 'Turn ideas into impactful ventures.',
        },
        travel_exploration: {
          title: 'Travel & Exploration',
          description: 'Discover new places and experiences.',
        },
        something_else: {
          title: 'Something Else',
          description: 'Craft a custom path for your life.',
        },
      },
    },
    step2: {
      title: 'What chapter of life are you in?',
      subtitle: 'Help us tailor your adventure. You can always change this later.',
      microcopy: 'Every journey begins from a different place.',
      options: {
        student: {
          title: 'Student',
          description: 'Focused on learning and growing.',
        },
        working_professional: {
          title: 'Working Professional',
          description: 'Balancing work and personal goals.',
        },
        entrepreneur: {
          title: 'Entrepreneur',
          description: 'Building something of your own.',
        },
        freelancer_creator: {
          title: 'Freelancer / Creator',
          description: 'Creating with flexibility and independence.',
        },
        parent_caregiver: {
          title: 'Parent / Caregiver',
          description: 'Managing family while growing personally.',
        },
        exam_prep: {
          title: 'Preparing for Exams',
          description: 'Working towards an important milestone.',
        },
        taking_break: {
          title: 'Taking a Break',
          description: 'Focusing on rest, recovery or a fresh start.',
        },
        something_else: {
          title: 'Something Else',
          description: 'Tell us about your current chapter.',
        },
      },
    },
    step3: {
      title: "What's driving your journey?",
      subtitle: 'There are no right or wrong answers. Choose the reason that feels closest to you.',
      customPlaceholder: 'Tell us what inspires you...',
      options: {
        best_version: {
          title: 'Best Version of Myself',
          description: 'Become the person you know you can be.',
        },
        build_discipline: {
          title: 'Build Discipline',
          description: 'Master focus, consistency, and daily habits.',
        },
        health_happiness: {
          title: 'Health & Happiness',
          description: 'Prioritize your well-being and energy.',
        },
        preparing_important: {
          title: 'Preparing for Something Important',
          description: 'Ready yourself for a major life event or goal.',
        },
        achieve_dreams: {
          title: 'Achieve My Dreams',
          description: 'Turn ambitious visions into reality.',
        },
        fresh_start: {
          title: 'Fresh Start',
          description: 'Reinvent routines and start a new chapter.',
        },
        support_family: {
          title: 'Support My Family',
          description: 'Create a better future for the people you love.',
        },
        something_else: {
          title: 'Something Else',
          description: 'Tell us what inspires your personal quest.',
        },
      },
    },
    step4: {
      title: 'How much time can you realistically dedicate most days?',
      subtitle: "Be honest. We'll build your journey around the time you actually have.",
      labels: {
        min5: '5 min',
        min10: '10 min',
        min15: '15 min',
        min20: '20 min',
        min30: '30 min',
        min45: '45 min',
        min60: '1 hour',
        min90: '90+ min',
      },
      feedback: {
        min5: 'Every small step counts.',
        min10: 'Consistent small efforts compound over time.',
        min15: 'A great starting point.',
        min20: 'A solid daily commitment to build real momentum.',
        min30: "You'll be able to make steady progress.",
        min45: 'Significant time to dive deep into your goals.',
        min60: "You're ready for a more ambitious journey.",
        min90: "We'll build a challenging adventure for you.",
      },
    },
    step5: {
      title: 'How would you like this journey to feel?',
      subtitle: 'Choose the coaching style that matches you best. You can change this anytime.',
      previewTitle: "TODAY'S QUEST PREVIEW",
      options: {
        explorer: {
          title: 'Explorer',
          description: 'Small daily wins. Steady and sustainable progress.',
          microcopy: 'Slow progress is still progress.',
          quests: ['Walk for 10 minutes'],
        },
        balanced: {
          title: 'Balanced',
          description: 'A healthy mix of challenge and consistency.',
          microcopy: 'Consistency creates momentum.',
          quests: ['Walk for 20 minutes', 'Read for 15 minutes'],
        },
        challenger: {
          title: 'Challenger',
          description: 'Push me beyond my comfort zone. I enjoy ambitious goals.',
          microcopy: 'Great adventures require bold steps.',
          quests: ['Walk for 45 minutes', 'Read for 30 minutes', 'Complete a workout'],
        },
      },
    },
    step6: {
      title: 'What usually gets in your way?',
      subtitle:
        "Select everything that applies. We'll adapt your journey to make it easier to stay consistent.",
      customPlaceholder: "Tell us what's holding you back...",
      toastMax: '⚠️ You can select up to 5 obstacles.',
      options: {
        too_busy: { title: 'Too Busy' },
        low_energy: { title: 'Low Energy' },
        easily_distracted: { title: 'Easily Distracted' },
        procrastination: { title: 'Procrastination' },
        forgetfulness: { title: 'I Forget' },
        stress: { title: 'Stress' },
        burnout: { title: 'Burnout' },
        perfectionism: { title: 'Perfectionism' },
        low_motivation: { title: 'Low Motivation' },
        poor_sleep: { title: 'Poor Sleep' },
        inconsistent_schedule: { title: 'Inconsistent Schedule' },
        something_else: { title: 'Something Else' },
      },
      feedback: {
        too_busy: "We'll keep your quests flexible.",
        forgetfulness: "We'll help you remember at the right time.",
        low_energy: "We'll recommend lighter quests when needed.",
        stress: "We'll encourage balance over intensity.",
        combined: "We'll tailor your quests and notifications around these challenges.",
      },
    },
    step7: {
      title: 'Your Journey Begins',
      subtitle:
        "We've prepared an adventure that's uniquely yours. You can change these preferences anytime.",
      beginButton: 'Begin My Journey',
      cards: {
        adventures: 'Your Adventures',
        chapter: 'Current Chapter',
        why: 'Your Why',
        time: 'Daily Commitment',
        style: 'Journey Style',
        obstacles: "We'll Help You With",
        noneSelected: 'Not specified',
      },
      loadingMessages: [
        'Preparing your first adventure...',
        'Packing your backpack...',
        'Drawing your map...',
        "Choosing today's quests...",
        'Sharpening your compass...',
        'Almost ready...',
      ],
      retryMessage: 'Something went wrong while setting up your profile. Please try again.',
      retryButton: 'Retry Profile Setup',
    },
  },
  navigation: {
    tabs: {
      adventure: 'Adventure',
      journey: 'Journey',
      compass: 'Compass',
      achievements: 'Achievements',
      profile: 'Profile',
    },
    compassSheet: {
      title: 'Compass Actions',
      subtitle: 'Quick actions to navigate and customize your journey.',
      createQuest: {
        title: 'Create Custom Quest',
        description: 'Design a personalized activity or daily habit',
      },
      dailyReflection: {
        title: 'Daily Reflection',
        description: 'Log your progress and capture your mindset',
      },
      quickChallenge: {
        title: 'Quick Challenge',
        description: 'Start a 5-minute focus or energy burst',
      },
      inventory: {
        title: 'Inventory & Items',
        description: 'View unlocked rewards, badges, and power-ups',
      },
      settings: {
        title: 'Preferences & Settings',
        description: 'Manage app audio, haptics, theme and notifications',
      },
    },
  },
  home: {
    greetings: {
      morning: 'Good Morning',
      afternoon: 'Good Afternoon',
      evening: 'Good Evening',
    },
    hero: {
      bondLevel: 'Bond Lvl {{level}}',
      levelBadge: 'Lvl {{level}}',
    },
    summary: {
      title: "Today's Adventure",
      subtitle: 'Track your active quest progress and momentum',
      continueButton: 'Continue Adventure',
      completedCount: '{{completed}} of {{total}} Quests Completed',
      remainingTime: '~{{minutes}} mins remaining',
    },
    xpCard: {
      title: 'Daily XP & Level Growth',
      nextLevel: '{{current}} / {{target}} XP to Level {{nextLevel}}',
    },
    questsSection: {
      title: "Today's Quests",
      subtitle: 'Your tailored daily challenges to complete',
      viewAll: 'View All',
      completedTab: 'Completed',
      allTab: 'All Quests',
    },
    streak: {
      title: '7 Day Streak 🔥',
      subtitle: 'You are on a roll! Keep completing quests daily to boost your XP multiplier.',
      multiplier: '1.25x XP Boost Active',
    },
    weekly: {
      title: 'Weekly Adventure Progress',
      subtitle: 'Consistency compounds into extraordinary growth',
      days: {
        mon: 'Mon',
        tue: 'Tue',
        wed: 'Wed',
        thu: 'Thu',
        fri: 'Fri',
        sat: 'Sat',
        sun: 'Sun',
      },
    },
    achievement: {
      title: 'Latest Achievement',
      unlockedBadge: 'Novice Adventurer Unlocked',
    },
  },
};
