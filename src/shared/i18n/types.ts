export interface TranslationDictionary {
  common: {
    continue: string;
    skip: string;
    cancel: string;
    back: string;
    next: string;
    done: string;
    selectedCountOfMax: string;
    stepCount: string;
  };
  splash: {
    brandName: string;
    tagline: string;
  };
  auth: {
    welcomeTitle: string;
    welcomeTagline: string;
    welcomeDescription: string;
    getStarted: string;
    alreadyHaveAccount: string;
    dontHaveAccount: string;
    signInTitle: string;
    signInSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    forgotPassword: string;
    signInButton: string;
    sendOtpButton: string;
    otpTabHelper: string;
    signUpTitle: string;
    signUpSubtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    confirmPasswordLabel: string;
    passwordHelper: string;
    createAccountButton: string;
    forgotPasswordTitle: string;
    forgotPasswordSubtitle: string;
    sendResetLink: string;
    instructionsSentTitle: string;
    instructionsSentText: string;
    backToSignIn: string;
    verifyOtpTitle: string;
    verifyOtpSubtitle: string;
    sentTo: string;
    resendCodeIn: string;
    didntReceiveCode: string;
    resendCode: string;
    sending: string;
    verifyButton: string;
  };
  validation: {
    requiredEmail: string;
    invalidEmail: string;
    requiredPassword: string;
    fullNameMin: string;
    fullNameMax: string;
    weakPasswordLength: string;
    weakPasswordUppercase: string;
    weakPasswordNumber: string;
    confirmPasswordRequired: string;
    passwordsMismatch: string;
    otpDigits: string;
    otpNumbersOnly: string;
  };
  errors: {
    unexpected: string;
    network: string;
    failedToFetch: string;
    invalidCredentials: string;
    userAlreadyExists: string;
    weakPassword: string;
    emailNotConfirmed: string;
    invalidOtp: string;
    tooManyAttempts: string;
    userNotFound: string;
  };
  onboarding: {
    step1: {
      title: string;
      subtitle: string;
      toastMax: string;
      options: Record<string, { title: string; description: string }>;
    };
    step2: {
      title: string;
      subtitle: string;
      microcopy: string;
      options: Record<string, { title: string; description: string }>;
    };
    step3: {
      title: string;
      subtitle: string;
      customPlaceholder: string;
      options: Record<string, { title: string; description: string }>;
    };
    step4: {
      title: string;
      subtitle: string;
      labels: Record<string, string>;
      feedback: Record<string, string>;
    };
    step5: {
      title: string;
      subtitle: string;
      previewTitle: string;
      options: Record<
        string,
        {
          title: string;
          description: string;
          microcopy: string;
          quests: string[];
        }
      >;
    };
    step6: {
      title: string;
      subtitle: string;
      customPlaceholder: string;
      toastMax: string;
      options: Record<string, { title: string }>;
      feedback: Record<string, string>;
    };
    step7: {
      title: string;
      subtitle: string;
      beginButton: string;
      cards: {
        adventures: string;
        chapter: string;
        why: string;
        time: string;
        style: string;
        obstacles: string;
        noneSelected: string;
      };
      loadingMessages: string[];
      retryMessage: string;
      retryButton: string;
    };
  };
  navigation: {
    tabs: {
      adventure: string;
      journey: string;
      compass: string;
      achievements: string;
      profile: string;
    };
    compassSheet: {
      title: string;
      subtitle: string;
      createQuest: { title: string; description: string };
      dailyReflection: { title: string; description: string };
      quickChallenge: { title: string; description: string };
      inventory: { title: string; description: string };
      settings: { title: string; description: string };
    };
  };
  home: {
    greetings: {
      morning: string;
      afternoon: string;
      evening: string;
    };
    hero: {
      bondLevel: string;
      levelBadge: string;
    };
    summary: {
      title: string;
      subtitle: string;
      continueButton: string;
      completedCount: string;
      remainingTime: string;
    };
    xpCard: {
      title: string;
      nextLevel: string;
    };
    questsSection: {
      title: string;
      subtitle: string;
      viewAll: string;
      completedTab: string;
      allTab: string;
    };
    streak: {
      title: string;
      subtitle: string;
      multiplier: string;
    };
    weekly: {
      title: string;
      subtitle: string;
      days: {
        mon: string;
        tue: string;
        wed: string;
        thu: string;
        fri: string;
        sat: string;
        sun: string;
      };
    };
    achievement: {
      title: string;
      unlockedBadge: string;
    };
  };
}

export type TranslationKeyPath =
  | 'common.continue'
  | 'common.skip'
  | 'common.cancel'
  | 'common.back'
  | 'common.next'
  | 'common.done'
  | 'common.selectedCountOfMax'
  | 'common.stepCount'
  | 'splash.brandName'
  | 'splash.tagline'
  | 'auth.welcomeTitle'
  | 'auth.welcomeTagline'
  | 'auth.welcomeDescription'
  | 'auth.getStarted'
  | 'auth.alreadyHaveAccount'
  | 'auth.dontHaveAccount'
  | 'auth.signInTitle'
  | 'auth.signInSubtitle'
  | 'auth.emailLabel'
  | 'auth.emailPlaceholder'
  | 'auth.passwordLabel'
  | 'auth.passwordPlaceholder'
  | 'auth.forgotPassword'
  | 'auth.signInButton'
  | 'auth.sendOtpButton'
  | 'auth.otpTabHelper'
  | 'auth.signUpTitle'
  | 'auth.signUpSubtitle'
  | 'auth.fullNameLabel'
  | 'auth.fullNamePlaceholder'
  | 'auth.confirmPasswordLabel'
  | 'auth.passwordHelper'
  | 'auth.createAccountButton'
  | 'auth.forgotPasswordTitle'
  | 'auth.forgotPasswordSubtitle'
  | 'auth.sendResetLink'
  | 'auth.instructionsSentTitle'
  | 'auth.instructionsSentText'
  | 'auth.backToSignIn'
  | 'auth.verifyOtpTitle'
  | 'auth.verifyOtpSubtitle'
  | 'auth.sentTo'
  | 'auth.resendCodeIn'
  | 'auth.didntReceiveCode'
  | 'auth.resendCode'
  | 'auth.sending'
  | 'auth.verifyButton'
  | 'validation.requiredEmail'
  | 'validation.invalidEmail'
  | 'validation.requiredPassword'
  | 'validation.fullNameMin'
  | 'validation.fullNameMax'
  | 'validation.weakPasswordLength'
  | 'validation.weakPasswordUppercase'
  | 'validation.weakPasswordNumber'
  | 'validation.confirmPasswordRequired'
  | 'validation.passwordsMismatch'
  | 'validation.otpDigits'
  | 'validation.otpNumbersOnly'
  | 'errors.unexpected'
  | 'errors.network'
  | 'errors.failedToFetch'
  | 'errors.invalidCredentials'
  | 'errors.userAlreadyExists'
  | 'errors.weakPassword'
  | 'errors.emailNotConfirmed'
  | 'errors.invalidOtp'
  | 'errors.tooManyAttempts'
  | 'errors.userNotFound'
  | 'onboarding.step1.title'
  | 'onboarding.step1.subtitle'
  | 'onboarding.step1.toastMax'
  | 'onboarding.step2.title'
  | 'onboarding.step2.subtitle'
  | 'onboarding.step2.microcopy'
  | 'onboarding.step3.title'
  | 'onboarding.step3.subtitle'
  | 'onboarding.step3.customPlaceholder'
  | 'onboarding.step4.title'
  | 'onboarding.step4.subtitle'
  | 'onboarding.step5.title'
  | 'onboarding.step5.subtitle'
  | 'onboarding.step5.previewTitle'
  | 'onboarding.step6.title'
  | 'onboarding.step6.subtitle'
  | 'onboarding.step6.customPlaceholder'
  | 'onboarding.step6.toastMax'
  | 'onboarding.step7.title'
  | 'onboarding.step7.subtitle'
  | 'onboarding.step7.beginButton'
  | 'home.greetings.morning'
  | 'home.greetings.afternoon'
  | 'home.greetings.evening'
  | 'home.summary.title'
  | 'home.summary.continueButton'
  | 'home.questsSection.title'
  | 'home.streak.title'
  | 'home.weekly.title'
  | 'home.achievement.title';
