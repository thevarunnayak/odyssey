import type { SpiritGuide, SpiritGuideId } from './spirit-guide.types';

export const SPIRIT_GUIDES: Record<SpiritGuideId, SpiritGuide> = {
  wolf: {
    id: 'wolf',
    name: 'Wolf',
    title: 'The Relentless Adventurer',
    description:
      'Driven by discipline, pack loyalty, and determination to conquer ambitious goals.',
    strengths: ['Unshakable Focus', 'Relentless Persistence', 'Strong Routine'],
    watchOutFor: ['Overworking without rest', 'Frustration with slow days'],
    motivationalQuote: 'The pack moves forward, step by step.',
    accentColor: '#94A3B8', // Brushed Silver
    metalFinish: 'Brushed Silver',
  },
  owl: {
    id: 'owl',
    name: 'Owl',
    title: 'The Wise Explorer',
    description: 'Guided by curiosity, deep learning, and thoughtful long-term planning.',
    strengths: ['Strategic Thinking', 'Curiosity & Learning', 'Calm Analysis'],
    watchOutFor: ['Analysis paralysis', 'Overthinking simple tasks'],
    motivationalQuote: 'Wisdom turns daily effort into mastery.',
    accentColor: '#F59E0B', // Antique Gold
    metalFinish: 'Antique Gold',
  },
  fox: {
    id: 'fox',
    name: 'Fox',
    title: 'The Clever Strategist',
    description:
      'Adaptable and sharp, finding efficient shortcuts to stay consistent even when busy.',
    strengths: ['High Adaptability', 'Creative Problem Solving', 'Efficiency'],
    watchOutFor: ['Distraction from shiny new goals', 'Skipping fundamentals'],
    motivationalQuote: 'Work smarter, adapt faster, achieve more.',
    accentColor: '#D97706', // Copper Bronze
    metalFinish: 'Copper Bronze',
  },
  lion: {
    id: 'lion',
    name: 'Lion',
    title: 'The Fearless Challenger',
    description:
      'Thrives on high stakes, bold challenges, and conquering hard milestones with courage.',
    strengths: ['Bold Ambition', 'High Courage', 'Competitive Drive'],
    watchOutFor: ['Burnout from over-commitment', 'Neglecting small wins'],
    motivationalQuote: 'Courage is the bedrock of great conquests.',
    accentColor: '#EAB308', // Royal Gold
    metalFinish: 'Royal Gold',
  },
  bear: {
    id: 'bear',
    name: 'Bear',
    title: 'The Steady Guardian',
    description:
      'Grounded, resilient, and dependable. Builds strength through patient, steady habits.',
    strengths: ['Unshakeable Stability', 'Patience', 'Strong Endurance'],
    watchOutFor: ['Resistance to routine changes', 'Low initial momentum'],
    motivationalQuote: 'Great mountains are moved one rock at a time.',
    accentColor: '#B45309', // Dark Bronze
    metalFinish: 'Dark Bronze',
  },
  eagle: {
    id: 'eagle',
    name: 'Eagle',
    title: 'The Visionary Leader',
    description: 'Soars above daily noise to focus on the big picture and long-term vision.',
    strengths: ['Big Picture Vision', 'High Inspiration', 'Clarity of Purpose'],
    watchOutFor: ['Impatient with repetitive micro-tasks'],
    motivationalQuote: 'Keep your eyes on the peak, not the stones.',
    accentColor: '#E2E8F0', // Platinum
    metalFinish: 'Platinum',
  },
  turtle: {
    id: 'turtle',
    name: 'Turtle',
    title: 'The Patient Achiever',
    description: 'Masters the art of slow, sustainable progress. Never stops moving forward.',
    strengths: ['Sustainable Momentum', 'High Resilience', 'Stress Free Progress'],
    watchOutFor: ['Excessive hesitation to increase difficulty'],
    motivationalQuote: 'Slow progress is still permanent progress.',
    accentColor: '#10B981', // Emerald Metal
    metalFinish: 'Emerald Metal',
  },
  dolphin: {
    id: 'dolphin',
    name: 'Dolphin',
    title: 'The Joyful Navigator',
    description: 'Brings playfulness, energy, and positive connection to every daily habit.',
    strengths: ['High Energy', 'Positive Mindset', 'Community Spirit'],
    watchOutFor: ['Losing interest when fun declines'],
    motivationalQuote: 'Joy makes every habit feel light.',
    accentColor: '#0EA5E9', // Sapphire Chrome
    metalFinish: 'Sapphire Chrome',
  },
  octopus: {
    id: 'octopus',
    name: 'Octopus',
    title: 'The Master Problem Solver',
    description: 'Multitasks effortlessly, managing complex schedules with clever resourcefulness.',
    strengths: ['Multitasking Mastery', 'Resourcefulness', 'Deep Focus'],
    watchOutFor: ['Scattering energy across too many fronts'],
    motivationalQuote: 'Complexity is just a puzzle waiting to be solved.',
    accentColor: '#A855F7', // Purple Titanium
    metalFinish: 'Purple Titanium',
  },
  deer: {
    id: 'deer',
    name: 'Deer',
    title: 'The Gentle Wanderer',
    description: 'Mindful and intuitive, nurturing personal balance, mindfulness, and inner peace.',
    strengths: ['Mindfulness', 'Intuitive Balance', 'Emotional Energy'],
    watchOutFor: ['Sensitivity to self-criticism'],
    motivationalQuote: 'Growth happens naturally in calm waters.',
    accentColor: '#FB7185', // Rose Gold
    metalFinish: 'Rose Gold',
  },
};
