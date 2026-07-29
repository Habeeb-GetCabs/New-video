import { Scene, RideRequest } from './types';

export const COMMERCIAL_SCENES: Scene[] = [
  {
    id: 1,
    start: 0,
    end: 5,
    title: "Hook: The Driver's Dilemma",
    tamilText: "வணக்கம் ராப்பிடோ, பைக், ஆட்டோ மற்றும் கார் ஓட்டுநர் நண்பர்களே!",
    englishText: "🛵 🛺 🚗 Rapido | Auto | Taxi Drivers! Never miss a ride again.",
    promptKey: "Prompt 3: Close-Up Driver Reaction & Screen",
    vehicle: 'auto',
    description: "Medium shot of an Indian auto-rickshaw driver seated in his auto looking at his mounted mobile phone screen waiting for orders."
  },
  {
    id: 2,
    start: 5,
    end: 15,
    title: "Core Feature: Instant Auto-Accept",
    tamilText: "ட்ரிப் வரும்போது நீங்க ஸ்கிரீனை கை வச்சு தொடுறதுக்கு முன்னாடியே... ஆட்டோமேட்டிக்கா அசெப்ட் பண்ண நம்ம Auto Clicker வந்தாச்சு!",
    englishText: "⚡ Instant Auto-Accept! Ride accepted in 0.05 seconds before anyone else!",
    promptKey: "Prompt 1: Extreme Close-Up of Smartphone Auto-Accepting",
    vehicle: 'bike',
    description: "Macro high-definition shot of a smartphone mounted on a motorcycle handlebar. A booking alert pops up and auto-clicks instantly!"
  },
  {
    id: 3,
    start: 15,
    end: 22,
    title: "Multi-Vehicle Versatility",
    tamilText: "வேகமான சவாரி ஏற்பு... ஒரு சவாரியும் மிஸ் ஆகாது! அதிக வருமானம் உங்களை தேடி வரும்!",
    englishText: "💯 100% Fast Accept across Bike, Auto, and Taxi fleets!",
    promptKey: "Prompt 2: Split-Screen / Montage of Drivers",
    vehicle: 'taxi',
    description: "Professional 3-panel split-screen showing a Rapido bike rider, auto-rickshaw driver, and taxi driver all getting instant bookings."
  },
  {
    id: 4,
    start: 22,
    end: 30,
    title: "Call to Action: Download SuperClicker",
    tamilText: "இப்பவே டவுன்லோட் பண்ணுங்க! உங்கள் உழைப்புக்கு ஏற்ற சரியான துணை!",
    englishText: "📲 SuperClicker - Download Now for Android & iOS!",
    promptKey: "CTA & Branding Screen",
    vehicle: 'auto',
    description: "Sleek branding screen with QR code, Google Play badge, and 5-star driver testimonials."
  }
];

export const AI_PROMPTS = [
  {
    id: 'prompt-1',
    title: 'Prompt 1: Extreme Close-Up of Smartphone Auto-Accepting (Main Feature)',
    category: 'Commercial Core',
    prompt: 'Macro high-definition shot of a smartphone mounted on a motorcycle handlebar in bright daylight. The smartphone screen shows a social media app, then a ride-hailing booking alert pops up suddenly. Before any hand reaches the screen, an automatic instant touch animation triggers, accepting the trip in a fraction of a second. The screen immediately updates to a green "Booking Accepted" status screen. Crisp photorealistic video, sharp UI detail, 4K resolution, 24fps commercial style.'
  },
  {
    id: 'prompt-2',
    title: 'Prompt 2: Split-Screen / Montage of Drivers (Bike, Auto, Car)',
    category: 'Multi-Vehicle Showcase',
    prompt: 'A professional 3-panel split-screen promotional video showing three different Indian vehicle drivers in daylight: a Rapido bike rider with a helmet, a yellow-and-black auto-rickshaw driver, and a taxi car driver. Each driver has a smartphone mounted on their vehicle dashboard. On all three screens simultaneously, ride booking pop-ups appear and are instantly auto-accepted automatically without any fingers touching the screens. Drivers look at their screens with happy, satisfied expressions. Vibrant colors, photorealistic, cinematic commercial.'
  },
  {
    id: 'prompt-3',
    title: 'Prompt 3: Close-Up Driver Reaction & Screen',
    category: 'Driver Story',
    prompt: 'Medium shot of an Indian auto-rickshaw driver seated in his auto rickshaw looking at his mounted mobile phone screen. A ride booking notification flashes on screen and gets automatically accepted instantly. A clear "Booking Accepted" checkmark displays on the phone screen. Bright, clean visual, realistic, high contrast.'
  }
];

export const SAMPLE_RIDES: RideRequest[] = [
  {
    id: 'ride-1',
    customerName: 'Rahul Sharma',
    pickup: 'MG Road Metro Station',
    dropoff: 'Cyber City Phase 2',
    fare: 185,
    distance: '3.4 km',
    vehicleType: 'bike',
    timeAgo: 'Just now',
    status: 'pending'
  },
  {
    id: 'ride-2',
    customerName: 'Priya Patel',
    pickup: 'Railway Station Gate 2',
    dropoff: 'Grand Imperial Hotel',
    fare: 320,
    distance: '6.8 km',
    vehicleType: 'auto',
    timeAgo: '1s ago',
    status: 'pending'
  },
  {
    id: 'ride-3',
    customerName: 'Amit Kumar',
    pickup: 'Airport Terminal 3',
    dropoff: 'Tech Park Sector V',
    fare: 750,
    distance: '14.2 km',
    vehicleType: 'taxi',
    timeAgo: '2s ago',
    status: 'pending'
  }
];
