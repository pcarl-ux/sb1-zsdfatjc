import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, MessageCircle, Phone, Mail, ArrowRight, Clock, CreditCard, MapPin, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  options?: ChatOption[];
  isTyping?: boolean;
}

interface ChatOption {
  id: string;
  text: string;
  action: string;
  icon?: React.ReactNode;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialQuickActions: ChatOption[] = [
  {
    id: 'booking-help',
    text: 'Booking Help',
    action: 'booking_help',
    icon: <CreditCard className="w-4 h-4" />
  },
  {
    id: 'cancellation',
    text: 'Cancellation & Refunds',
    action: 'cancellation',
    icon: <Clock className="w-4 h-4" />
  },
  {
    id: 'travel-requirements',
    text: 'Travel Requirements',
    action: 'travel_requirements',
    icon: <MapPin className="w-4 h-4" />
  },
  {
    id: 'safety-insurance',
    text: 'Safety & Insurance',
    action: 'safety_insurance',
    icon: <Shield className="w-4 h-4" />
  }
];

const chatFlows = {
  greeting: {
    message: "Hi there! 👋 I'm TrotBot, your travel assistant. I'm here to help you with any questions about booking adventures, travel requirements, cancellations, and more. How can I assist you today?",
    options: initialQuickActions
  },
  booking_help: {
    message: "I'd be happy to help with your booking! What specific question do you have?",
    options: [
      { id: 'how-to-book', text: 'How do I book a tour?', action: 'how_to_book' },
      { id: 'payment-methods', text: 'What payment methods do you accept?', action: 'payment_methods' },
      { id: 'booking-confirmation', text: 'I haven\'t received my booking confirmation', action: 'booking_confirmation' },
      { id: 'modify-booking', text: 'Can I modify my booking?', action: 'modify_booking' }
    ]
  },
  how_to_book: {
    message: "Booking with TrotPlanet is easy! Here's how:\n\n1. 🔍 Browse our experiences or search for destinations\n2. 📅 Select your preferred dates and number of travelers\n3. 💳 Complete secure checkout with your payment details\n4. 📧 Receive instant confirmation via email\n5. 📱 Download your mobile voucher\n\nNeed help with a specific step?",
    options: [
      { id: 'find-tours', text: 'Help me find tours', action: 'find_tours' },
      { id: 'payment-help', text: 'Payment issues', action: 'payment_help' },
      { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
    ]
  },
  payment_methods: {
    message: "We accept multiple payment methods for your convenience:\n\n💳 **Credit/Debit Cards**: Visa, Mastercard, American Express\n🅿️ **PayPal**: Secure PayPal payments\n🇨🇳 **AliPay**: For international travelers\n💙 **GCash**: Philippines mobile wallet\n🟢 **Maya (PayMaya)**: Philippines digital wallet\n\nAll payments are secured with 256-bit SSL encryption. We never store your payment information.",
    options: [
      { id: 'payment-security', text: 'Is my payment secure?', action: 'payment_security' },
      { id: 'payment-failed', text: 'My payment failed', action: 'payment_failed' },
      { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
    ]
  },
  cancellation: {
    message: "I can help you with cancellations and refunds. What would you like to know?",
    options: [
      { id: 'cancel-policy', text: 'What\'s your cancellation policy?', action: 'cancel_policy' },
      { id: 'how-to-cancel', text: 'How do I cancel my booking?', action: 'how_to_cancel' },
      { id: 'refund-time', text: 'How long do refunds take?', action: 'refund_time' },
      { id: 'operator-cancelled', text: 'Tour operator cancelled my trip', action: 'operator_cancelled' }
    ]
  },
  cancel_policy: {
    message: "Our cancellation policy varies by tour operator, but here are the general guidelines:\n\n✅ **Free Cancellation**: Most tours offer free cancellation up to 24-48 hours before departure\n⏰ **7+ Days Before**: Usually full refund minus processing fees\n⚠️ **48 Hours Before**: Partial refund (typically 50%)\n❌ **24 Hours Before**: Usually non-refundable\n\nCheck your booking confirmation for specific terms. Weather-related cancellations by operators result in full refunds.",
    options: [
      { id: 'cancel-now', text: 'I want to cancel my booking', action: 'how_to_cancel' },
      { id: 'weather-cancel', text: 'What about weather cancellations?', action: 'weather_cancel' },
      { id: 'back-cancel', text: '← Back to Cancellation Help', action: 'cancellation' }
    ]
  },
  travel_requirements: {
    message: "I can help you prepare for your adventure! What do you need to know?",
    options: [
      { id: 'visa-requirements', text: 'Do I need a visa?', action: 'visa_requirements' },
      { id: 'what-to-pack', text: 'What should I pack?', action: 'what_to_pack' },
      { id: 'age-restrictions', text: 'Are there age restrictions?', action: 'age_restrictions' },
      { id: 'dietary-restrictions', text: 'I have dietary restrictions', action: 'dietary_restrictions' }
    ]
  },
  safety_insurance: {
    message: "Your safety is our top priority! How can I help you feel confident about your adventure?",
    options: [
      { id: 'safety-measures', text: 'What safety measures are in place?', action: 'safety_measures' },
      { id: 'travel-insurance', text: 'Do I need travel insurance?', action: 'travel_insurance' },
      { id: 'emergency-support', text: 'Emergency support during tours', action: 'emergency_support' },
      { id: 'operator-verification', text: 'How are operators verified?', action: 'operator_verification' }
    ]
  },
  safety_measures: {
    message: "We take safety seriously with multiple layers of protection:\n\n🛡️ **DOT-Accredited Operators**: All partners are government-certified\n👨‍🏫 **Licensed Guides**: Professional, trained local guides\n🎒 **Safety Equipment**: Provided for all adventure activities\n📞 **24/7 Emergency Support**: Always available during tours\n🏥 **First Aid Trained**: Guides certified in first aid\n📋 **Safety Briefings**: Comprehensive pre-tour safety instructions\n\nEvery tour undergoes safety assessment before listing.",
    options: [
      { id: 'emergency-contact', text: 'Emergency contact numbers', action: 'emergency_contact' },
      { id: 'insurance-recommend', text: 'Do you recommend insurance?', action: 'travel_insurance' },
      { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
    ]
  },
  live_agent: {
    message: "I'll connect you with one of our travel specialists who can provide personalized assistance. Please provide your contact information and a brief description of how we can help you.",
    options: [
      { id: 'phone-callback', text: '📞 Request Phone Callback', action: 'phone_callback' },
      { id: 'email-support', text: '📧 Email Support', action: 'email_support' },
      { id: 'urgent-help', text: '🚨 Urgent Travel Emergency', action: 'urgent_help' }
    ]
  }
};

export const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentFlow, setCurrentFlow] = useState('greeting');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initialize with greeting
      setTimeout(() => {
        addBotMessage(chatFlows.greeting.message, chatFlows.greeting.options);
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (content: string, options?: ChatOption[]) => {
    const message: Message = {
      id: Date.now().toString(),
      type: 'bot',
      content,
      timestamp: new Date(),
      options
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (content: string) => {
    const message: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const simulateTyping = (callback: () => void, delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, delay);
  };

  const handleOptionClick = (option: ChatOption) => {
    addUserMessage(option.text);
    
    simulateTyping(() => {
      const flow = chatFlows[option.action as keyof typeof chatFlows];
      if (flow) {
        addBotMessage(flow.message, flow.options);
        setCurrentFlow(option.action);
      } else {
        // Handle special actions
        handleSpecialAction(option.action);
      }
    });
  };

  const handleSpecialAction = (action: string) => {
    switch (action) {
      case 'find_tours':
        addBotMessage("Great! I can help you find the perfect adventure. You can:\n\n🔍 **Browse by Category**: Adventure, Cultural, Nature, Beach, Mountain, Wildlife\n🗺️ **Search by Destination**: Philippines, Southeast Asia, and more\n💰 **Filter by Budget**: Find tours within your price range\n📅 **Check Availability**: See what's available for your dates\n\nWould you like me to connect you with a travel specialist for personalized recommendations?", [
          { id: 'live-agent', text: 'Yes, connect me with a specialist', action: 'live_agent' },
          { id: 'browse-myself', text: 'I\'ll browse on my own', action: 'browse_myself' }
        ]);
        break;
      
      case 'payment_help':
        addBotMessage("I can help you with payment-related questions. What do you need help with?", [
          { id: 'payment-methods', text: 'What payment methods do you accept?', action: 'payment_methods' },
          { id: 'payment-security', text: 'Is my payment secure?', action: 'payment_security' },
          { id: 'payment-failed', text: 'My payment failed', action: 'payment_failed' },
          { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
        ]);
        break;

      case 'payment_security':
        addBotMessage("Absolutely! Your payment security is guaranteed:\n\n🔒 **256-bit SSL Encryption**: Bank-level security\n🛡️ **PCI DSS Compliant**: Industry standard compliance\n🚫 **No Storage**: We never store your payment details\n✅ **Verified Partners**: All payment processors are certified\n🔐 **Fraud Protection**: Advanced fraud detection systems\n\nYour financial information is as secure as online banking.", [
          { id: 'payment-failed', text: 'My payment still failed', action: 'payment_failed' },
          { id: 'back-payment', text: '← Back to Payment Help', action: 'payment_help' }
        ]);
        break;

      case 'payment_failed':
        addBotMessage("I'm sorry your payment didn't go through. Let's troubleshoot this together:\n\n🔍 **Immediate Steps to Try**:\n\n1️⃣ **Verify Card Details**\n   • Card number entered correctly\n   • CVV code (3-4 digits on back)\n   • Expiration date is current\n   • Billing address matches bank records\n\n2️⃣ **Check Your Bank**\n   • Sufficient funds available\n   • Card is activated for online purchases\n   • No international transaction block\n   • Daily spending limit not exceeded\n\n3️⃣ **Try Alternative Solutions**\n   • Use a different card\n   • Try PayPal instead\n   • Clear browser cache and retry\n   • Try from a different device/browser\n   • Disable VPN or ad blockers\n\n4️⃣ **Contact Your Bank**\n   • Some banks auto-decline online travel bookings for security\n   • Request they whitelist TrotPlanet\n   • Verify if transaction was flagged as suspicious\n\n💡 **Common Causes**:\n❌ 3D Secure authentication not completed\n❌ Expired or incorrect card details\n❌ Bank fraud prevention system blocking\n❌ Insufficient funds or credit limit\n❌ Card not enabled for international transactions\n\n📧 **Need Direct Help?**\nIf you continue having issues, please contact our payment support team at support@trotplanet.com with:\n• Your booking reference (if available)\n• Last 4 digits of card used\n• Error message received\n• Screenshot of error (if possible)\n\nWe'll respond within 2 hours during business hours!", [
          { id: 'contact-payment', text: 'Contact payment support now', action: 'live_agent' },
          { id: 'try-paypal', text: 'How do I use PayPal?', action: 'paypal_help' },
          { id: 'back-payment', text: '← Back to Payment Help', action: 'payment_help' }
        ]);
        break;

      case 'paypal_help':
        addBotMessage("Using PayPal is easy and secure! Here's your complete guide:\n\n💙 **How to Pay with PayPal**:\n\n**Step 1: At Checkout**\n   • Proceed to payment page\n   • Select 'PayPal' as your payment method\n   • Click 'Continue to PayPal'\n\n**Step 2: PayPal Login**\n   • Log in to your PayPal account\n   • Or create a new account if you don't have one\n\n**Step 3: Confirm Payment**\n   • Review your booking details\n   • Confirm the payment amount\n   • Click 'Complete Purchase'\n\n**Step 4: Return to TrotPlanet**\n   • You'll be redirected back automatically\n   • Your booking confirmation will be sent via email\n\n✨ **Benefits of Using PayPal**:\n\n🔒 **Extra Security**\n   • Your card details stay with PayPal\n   • Buyer protection included\n   • Dispute resolution available\n\n💳 **Flexible Funding**\n   • Use PayPal balance\n   • Link credit/debit cards\n   • Link bank account\n   • Use PayPal Credit\n\n🌍 **Global Acceptance**\n   • Works in 200+ countries\n   • Automatic currency conversion\n   • No foreign transaction fees from us\n\n⚡ **Quick Checkout**\n   • One-click payment\n   • Save time on future bookings\n   • No need to re-enter card details\n\n❓ **Common PayPal Questions**:\n\n**Q: Do I need a PayPal account?**\nA: Not always! You can often check out as a guest using just your card through PayPal's secure system.\n\n**Q: Are there extra fees?**\nA: No! We don't charge extra for PayPal payments. Any fees are handled by PayPal directly.\n\n**Q: Is it safe?**\nA: Yes! PayPal uses bank-level encryption and offers buyer protection on eligible purchases.\n\n**Q: What if payment fails?**\nA: Check your PayPal balance/linked cards, ensure your account is verified, and try again. Contact PayPal support if issues persist.\n\n📧 **Still Having Issues?**\nContact our support team at support@trotplanet.com and we'll help you complete your booking!", [
          { id: 'payment-security', text: 'Is PayPal secure?', action: 'payment_security' },
          { id: 'other-payment', text: 'Show other payment methods', action: 'payment_methods' },
          { id: 'back-payment', text: '← Back to Payment Help', action: 'payment_help' }
        ]);
        break;

      case 'booking_confirmation':
        addBotMessage("Don't worry! Let me help you locate your booking confirmation. Here are the steps to take:\n\n📧 **Check Your Email**:\n\n1️⃣ **Primary Inbox**\n   • Search for emails from support@trotplanet.com\n   • Search for your booking reference number\n   • Look for subject line containing \"Booking Confirmation\"\n\n2️⃣ **Other Email Folders**\n   • Check your Spam/Junk folder\n   • Check Promotions or Updates tab (Gmail)\n   • Check Social or Other categories\n\n3️⃣ **Email Filters**\n   • Check if filters are blocking our emails\n   • Add support@trotplanet.com to your contacts\n   • Mark our emails as \"Not Spam\"\n\n⏰ **Timing Information**:\n• Confirmations are usually sent within 5-10 minutes\n• During peak hours, it may take up to 30 minutes\n• If it's been over 1 hour, we should investigate\n\n🔍 **What to Do Next**:\n\n✅ **If You Find It**:\n   • Download and save the confirmation PDF\n   • Add support@trotplanet.com to your safe senders\n   • Take a screenshot for quick access\n\n❌ **If You Still Can't Find It**:\n   • We can resend your confirmation immediately\n   • Verify your email address is correct\n   • Contact our support team for assistance\n\n📱 **Alternative Access**:\n   • Check your TrotPlanet account dashboard\n   • Look for SMS confirmation if you provided a phone number\n   • Log in to view your booking history\n\n💡 **Important Details in Your Confirmation**:\n• Booking reference number\n• Tour date, time, and meeting point\n• Voucher with QR code\n• Operator contact information\n• Cancellation policy\n• What to bring checklist\n\nWould you like me to help you resend your confirmation or connect you with support?", [
          { id: 'resend-confirmation', text: 'Resend my confirmation email', action: 'live_agent' },
          { id: 'check-account', text: 'How do I check my account?', action: 'account_access' },
          { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
        ]);
        break;

      case 'emergency_contact':
        addBotMessage("Here are your emergency contact numbers:\n\n🚨 **24/7 Emergency Hotline**: +63 912 345 6789\n📧 **Emergency Email**: emergency@trotplanet.com\n💬 **WhatsApp Support**: +63 912 345 6789\n🏥 **Local Emergency Services**: 911 (Philippines)\n\n**During Tours**: Your guide will have direct contact with our emergency response team. Keep these numbers saved in your phone!", [
          { id: 'save-contacts', text: 'How do I save these contacts?', action: 'save_contacts' },
          { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
        ]);
        break;

      case 'emergency_support':
        addBotMessage("Here are your emergency contact numbers:\n\n🚨 **24/7 Emergency Hotline**: +63 912 345 6789\n📧 **Emergency Email**: emergency@trotplanet.com\n💬 **WhatsApp Support**: +63 912 345 6789\n🏥 **Local Emergency Services**: 911 (Philippines)\n\n**During Tours**: Your guide will have direct contact with our emergency response team. Keep these numbers saved in your phone!", [
          { id: 'save-contacts', text: 'How do I save these contacts?', action: 'save_contacts' },
          { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
        ]);
        break;

      case 'save_contacts':
        addBotMessage("Here's how to save our emergency contacts to your phone:\n\n📱 **On iPhone**:\n1. Tap the phone number above to highlight it\n2. Tap 'Add to Contacts'\n3. Choose 'Create New Contact' or add to existing\n4. Enter the name (e.g., 'TrotPlanet Emergency')\n5. Tap 'Done' to save\n\n📱 **On Android**:\n1. Long-press the phone number to select it\n2. Tap 'Add to Contacts' from the menu\n3. Select 'Create new contact' or add to existing\n4. Enter the contact name (e.g., 'TrotPlanet Emergency')\n5. Tap 'Save'\n\n💡 **Pro Tips**:\n• Save all numbers before your trip\n• Add 'ICE' (In Case of Emergency) to the contact name\n• Screenshot this chat for quick reference\n• Share contacts with your travel companions\n• Test the WhatsApp number to ensure it works\n\n📧 **For Email**:\n• Add emergency@trotplanet.com to your email contacts\n• Mark as 'Important' or 'VIP' for priority access\n\nYou can also find these contacts in your booking confirmation email!", [
          { id: 'back-emergency', text: '← Back to Emergency Contacts', action: 'emergency_contact' }
        ]);
        break;

      case 'operator_verification':
        addBotMessage("We maintain the highest standards for all tour operators through our comprehensive verification process:\n\n✅ **DOT Accreditation**: All operators must have valid Department of Tourism certification\n📋 **Business Registration**: Verified legal business documents and permits\n👨‍🏫 **Guide Licensing**: All guides must hold professional tourism licenses\n🔍 **Background Checks**: Thorough vetting of operators and staff\n⭐ **Quality Audits**: Regular on-site inspections and quality assessments\n💬 **Customer Reviews**: Continuous monitoring of guest feedback and ratings\n🏆 **Performance Standards**: Operators must maintain minimum service quality scores\n\nOnly operators who meet all requirements are listed on TrotPlanet. We regularly re-verify credentials to ensure ongoing compliance.", [
          { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
        ]);
        break;

      case 'travel_insurance':
        addBotMessage("While not mandatory, we strongly recommend travel insurance for your peace of mind:\n\n✅ **Highly Recommended For**:\n• Adventure activities (hiking, diving, water sports)\n• International travel\n• Expensive bookings\n• Travelers with pre-existing medical conditions\n\n🛡️ **What Insurance Should Cover**:\n💰 Trip cancellation and interruption\n🏥 Medical emergencies and evacuation\n🧳 Lost or delayed baggage\n✈️ Flight delays and missed connections\n🚑 Emergency medical expenses\n⚠️ Adventure activity coverage\n\n💡 **Important Notes**:\n• Purchase insurance soon after booking for full coverage\n• Read policy details carefully for exclusions\n• Verify adventure activities are covered\n• Keep policy documents and emergency numbers accessible\n\nMany travelers find insurance provides valuable protection and peace of mind throughout their journey.", [
          { id: 'insurance-providers', text: 'Recommended insurance providers?', action: 'insurance_providers' },
          { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
        ]);
        break;

      case 'insurance_providers':
        addBotMessage("Here are trusted travel insurance providers popular with our travelers:\n\n🌍 **International Providers**:\n\n**World Nomads** (worldnomads.com)\n• Excellent for adventure travel\n• Covers over 150 activities\n• Extend policy while traveling\n• 24/7 emergency assistance\n\n**SafetyWing** (safetywing.com)\n• Great for long-term travelers\n• Affordable monthly coverage\n• Covers remote work abroad\n\n**Allianz Global Assistance** (allianztravelinsurance.com)\n• Comprehensive coverage options\n• Strong medical coverage\n• 24/7 hotline support\n\n🇵🇭 **Philippines-Based Providers**:\n\n**Pacific Cross** (pacificcross.com.ph)\n• Local presence in Philippines\n• Medical and travel coverage\n\n**Malayan Insurance** (malayan.com.ph)\n• Comprehensive travel plans\n• Emergency assistance\n\n💡 **Tips for Choosing**:\n• Compare coverage and prices\n• Check adventure activity coverage\n• Verify medical evacuation limits\n• Read reviews from other travelers\n• Buy within 14 days of booking for best coverage\n\n⚠️ TrotPlanet is not affiliated with these providers. Please review terms and conditions before purchasing.", [
          { id: 'back-insurance', text: '← Back to Insurance Info', action: 'travel_insurance' },
          { id: 'back-safety', text: '← Back to Safety Help', action: 'safety_insurance' }
        ]);
        break;

      case 'live_agent':
        addBotMessage("I'll connect you with one of our travel specialists! They're available:\n\n📞 **Phone Support**: Mon-Fri, 9AM-6PM PST\n💬 **Live Chat**: Available 24/7\n📧 **Email Support**: Response within 24 hours\n\nWhat's the best way to reach you?", chatFlows.live_agent.options);
        break;
      
      case 'phone_callback':
        addBotMessage("Perfect! I'll arrange a phone callback for you. Please provide:\n\n📱 Your phone number\n🕐 Preferred time for callback\n📝 Brief description of your inquiry\n\nOur travel specialists typically call back within 2 hours during business hours.", [
          { id: 'callback-form', text: 'Fill callback form', action: 'callback_form' },
          { id: 'other-contact', text: 'Try another contact method', action: 'live_agent' }
        ]);
        break;

      case 'how_to_cancel':
        addBotMessage("You can cancel your booking through your account dashboard or by contacting our customer service team at support@trotplanet.com. We recommend canceling as early as possible to maximize your refund eligibility.", [
          { id: 'back-cancel', text: '← Back to Cancellation Help', action: 'cancellation' }
        ]);
        break;

      case 'refund_time':
        addBotMessage("Refunds are typically processed within 5-10 business days after cancellation approval. The time it takes to appear in your account depends on your payment method and bank processing times.", [
          { id: 'back-cancel', text: '← Back to Cancellation Help', action: 'cancellation' }
        ]);
        break;

      case 'operator_cancelled':
        addBotMessage("If a tour operator cancels your trip, you'll receive a full refund or the option to reschedule to another available date. We'll notify you immediately and our customer service team will assist with rebooking or processing your refund.", [
          { id: 'back-cancel', text: '← Back to Cancellation Help', action: 'cancellation' }
        ]);
        break;

      case 'browse_myself':
        addBotMessage("No problem! Just let us know if you need help or you can reach us through support@trotplanet.com.", [
          { id: 'main-menu', text: '← Back to main menu', action: 'greeting' }
        ]);
        break;

      case 'email_support':
        addBotMessage("To connect to us through email, you reach us through support@trotplanet.com. Just send us a message for anything you need help.", [
          { id: 'main-menu', text: '← Back to main menu', action: 'greeting' }
        ]);
        break;

      case 'modify_booking':
        addBotMessage("Modifications depend on the specific tour operator's policy and availability. Contact our customer service team as soon as possible, and we'll help you make changes if possible. Some modifications may incur additional fees.", [
          { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
        ]);
        break;

      case 'visa_requirements':
        addBotMessage("Visa requirements vary by destination and your nationality. We provide general guidance, but it's your responsibility to ensure you have proper travel documents. Check with the relevant embassy or consulate for the most current requirements.", [
          { id: 'back-travel', text: '← Back to Travel Requirements', action: 'travel_requirements' }
        ]);
        break;

      case 'what_to_pack':
        addBotMessage("Each experience includes a detailed packing list in your booking confirmation. Generally, bring comfortable walking shoes, weather-appropriate clothing, sunscreen, and any personal medications. Specific gear requirements will be outlined for each tour.", [
          { id: 'back-travel', text: '← Back to Travel Requirements', action: 'travel_requirements' }
        ]);
        break;

      case 'age_restrictions':
        addBotMessage("Age restrictions vary by experience. Some adventures are suitable for all ages, while others may have minimum age requirements for safety reasons. Age restrictions are clearly listed on each tour page.", [
          { id: 'back-travel', text: '← Back to Travel Requirements', action: 'travel_requirements' }
        ]);
        break;

      case 'account_access':
        addBotMessage("To access your TrotPlanet account and view your bookings:\n\n1. Click the 'Sign In' button at the top right of the page\n2. Enter the email address you used when making your booking\n3. Enter your password\n4. Once logged in, you can view all your bookings, confirmation details, and vouchers\n\nIf you've forgotten your password, use the 'Forgot Password' link on the sign-in page to reset it. If you're having trouble accessing your account, our support team can help.", [
          { id: 'back-booking', text: '← Back to Booking Help', action: 'booking_help' }
        ]);
        break;

      default:
        addBotMessage("Most tour operators can accommodate common dietary restrictions with advance notice. Please inform us of any allergies or dietary requirements during booking, and we'll coordinate with the tour operator to ensure your needs are met.", [
          { id: 'main-menu', text: '← Back to main menu', action: 'greeting' }
        ]);
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    addUserMessage(inputValue);
    const userInput = inputValue.toLowerCase();
    setInputValue('');
    
    // Simple keyword matching for free-form input
    simulateTyping(() => {
      if (userInput.includes('book') || userInput.includes('reservation')) {
        const flow = chatFlows.booking_help;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('cancel') || userInput.includes('refund')) {
        const flow = chatFlows.cancellation;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('visa') || userInput.includes('travel') || userInput.includes('requirement')) {
        const flow = chatFlows.travel_requirements;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('safe') || userInput.includes('insurance') || userInput.includes('emergency')) {
        const flow = chatFlows.safety_insurance;
        addBotMessage(flow.message, flow.options);
      } else if (userInput.includes('human') || userInput.includes('agent') || userInput.includes('person')) {
        const flow = chatFlows.live_agent;
        addBotMessage(flow.message, flow.options);
      } else {
        addBotMessage("I understand you're looking for help. Let me show you the main topics I can assist with, or I can connect you with a human agent for more specific questions.", [
          ...initialQuickActions,
          { id: 'live-agent', text: '👤 Talk to a human agent', action: 'live_agent' }
        ]);
      }
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-gradient-to-r from-amber-500 to-amber-400 rounded-t-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">TrotBot</h3>
              <p className="text-xs text-white/80">Travel Assistant</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                <div
                  className={`rounded-2xl px-4 py-2 ${
                    message.type === 'user'
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                </div>
                
                {message.options && (
                  <div className="mt-3 space-y-2">
                    {message.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleOptionClick(option)}
                        className="w-full text-left p-3 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-amber-200 transition-colors text-sm flex items-center"
                      >
                        {option.icon && <span className="mr-2">{option.icon}</span>}
                        {option.text}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.type === 'user' ? 'order-1 ml-2 bg-amber-100' : 'order-2 mr-2 bg-slate-200'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-amber-600" />
                ) : (
                  <Bot className="w-4 h-4 text-slate-600" />
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center space-x-2 bg-slate-100 rounded-2xl px-4 py-2">
                <Bot className="w-4 h-4 text-slate-600" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-200">
          <div className="flex space-x-2">
            <Input
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              variant="gold"
              size="sm"
              className="px-3"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-slate-500 mt-2 text-center">
            Powered by TrotPlanet AI • Available 24/7
          </p>
        </div>
      </div>
    </div>
  );
};