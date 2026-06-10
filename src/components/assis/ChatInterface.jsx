import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, Plus, Sparkles, User, Truck, Package, Minimize2, Maximize2 } from 'lucide-react';
import styles from './ChatInterface.module.css';
import HeartAnimation from './HeartAnimation';
import OrderStatusSideTab from './OrderStatusSideTab';
import OrderStatusFlow, { OrderResult, MOCK_ORDERS } from './OrderStatusFlow';
import AccountLinkPrompt, { mockCheckAccount, mockGetName } from './AccountLinkPrompt';
import InChatAccountForm from './InChatAccountForm';
import OrderLinkCta from './OrderLinkCta';
import MyOrdersList, { USER_MOCK_ORDERS } from './MyOrdersList';
import AccountDrawer from './AccountDrawer';
import OrderCheckForm from './OrderCheckForm';
import EditDetailsForm from './EditDetailsForm';
import ProductSelector from './ProductSelector';
import ReturnReasonSelector from './ReturnReasonSelector';
import DefectReportForm from './DefectReportForm';
import AddressChangeForm from './AddressChangeForm';

const SIMULATED_RESPONSES = {
  // During business hours
  businessHours: {
    default: "אני כאן לעזור! ספרי לי יותר על מה את מחפשת ואשמח לסייע.",
    hours: "אנחנו זמינים בימים א׳-ה׳ בין השעות 9:00-18:00, וביום ו׳ בין 9:00-14:00. כרגע אנחנו פעילים ונציג אנושי יכול לעזור לך 😊",
    availability: "כרגע אנחנו פעילים ויש נציגים זמינים. אשמח לעזור או שנציג אנושי יכול להמשיך איתך.",
    shipping: "משלוח חינם להזמנות מעל 200 ש״ח! משלוח רגיל לוקח 3-5 ימי עסקים, ומשלוח מהיר זמין בתוספת של 30 ש״ח עם אספקה תוך 1-2 ימים.",
    return: "מדיניות ההחזרות שלנו מאפשרת החזרה בתוך 30 יום מהרכישה. הפריטים צריכים להיות לא משומשים ובאריזה המקורית. אשמח לעזור לך להתחיל בתהליך!",
    exchange: "החלפות אפשר לבצע בתוך 30 יום מקבלת המוצר. אם המוצר לא מתאים או שיש בעיה, נשמח להחליף לך לדגם אחר או מידה אחרת.",
    order: "כדי לבדוק את סטטוס ההזמנה שלך, אשמח לקבל את מספר ההזמנה. את מוצאת אותו במייל האישור שקיבלת. איזה מספר הזמנה יש לך?",
    payment: "אנחנו מקבלים תשלום בכרטיסי אשראי (ויזה, מאסטרקארד, אמריקן אקספרס), פייבוקס, ביט ותשלום במזומן עם השליח.",
    warranty: "כל המוצרים שלנו מגיעים עם אחריות מלאה של 12 חודשים. במידה ויש תקלה או בעיה, אנחנו כאן לטפל בזה מהר!",
    product: "יש לנו מגוון רחב של מוצרים זמינים. על איזה מוצר מדובר? אשמח לעזור לך למצוא בדיוק מה שאת צריכה 😊",
    availability: "רוב המוצרים שלנו זמינים במלאי מיידי. אם את מחפשת משהו ספציפי, תגידי לי מה ואבדוק לך את הזמינות.",
    price: "המחירים באתר מעודכנים ותקפים. אם יש לך שאלה על מחיר של מוצר מסוים, אני כאן לעזור!",
    discount: "יש לנו מבצעים שוטפים שמתעדכנים באתר. לקוחות רשומים גם מקבלים הודעות על מבצעים מיוחדים וקופונים ישירות למייל 😊",
    contact: "אפשר ליצור קשר איתנו כאן בצ׳אט, או דרך וואטסאפ, מייל או טלפון. מה שהכי נוח לך!"
  },
  // Outside business hours
  outsideHours: {
    default: "אני כאן לעזור עם כל שאלה 😊 כרגע אנחנו מחוץ לשעות הפעילות, אבל נציג אנושי יחזור אלייך בהקדם בשעות הפעילות.",
    hours: "שעות הפעילות שלנו הן א׳-ה׳ בין 9:00-18:00, וביום ו׳ בין 9:00-14:00. כרגע אנחנו מחוץ לשעות הפעילות, אבל אני כאן לעזור 😊",
    availability: "כרגע אנחנו מחוץ לשעות הפעילות. נציג אנושי יחזור אלייך בשעות הפעילות הקרובות.",
    shipping: "משלוח חינם להזמנות מעל 200 ש״ח! משלוח רגיל לוקח 3-5 ימי עסקים, ומשלוח מהיר זמין בתוספת של 30 ש״ח עם אספקה תוך 1-2 ימים.",
    return: "מדיניות ההחזרות שלנו מאפשרת החזרה בתוך 30 יום מהרכישה. הפריטים צריכים להיות לא משומשים ובאריזה המקורית. אם צריך עזרה מנציג אנושי, אשמח לתאם שיחזרו אלייך בשעות הפעילות 😊",
    exchange: "החלפות אפשר לבצע בתוך 30 יום מקבלת המוצר. אם המוצר לא מתאים או שיש בעיה, נציג אנושי ישמח לעזור לך בשעות הפעילות.",
    order: "כדי לבדוק את סטטוס ההזמנה שלך, נציג אנושי יוכל לעזור בשעות הפעילות. את מוצאת את מספר ההזמנה במייל האישור שקיבלת.",
    payment: "אנחנו מקבלים תשלום בכרטיסי אשראי (ויזה, מאסטרקארד, אמריקן אקספרס), פייבוקס, ביט ותשלום במזומן עם השליח.",
    warranty: "כל המוצרים שלנו מגיעים עם אחריות מלאה של 12 חודשים. במידה ויש תקלה או בעיה, נציג אנושי יחזור אלייך בשעות הפעילות לטפל בזה.",
    product: "יש לנו מגוון רחב של מוצרים זמינים. אשמח לעזור, או שנציג אנושי יחזור אלייך בשעות הפעילות עם מידע מפורט יותר 😊",
    availability: "רוב המוצרים שלנו זמינים במלאי מיידי. נציג אנושי יכול לבדוק זמינות ספציפית בשעות הפעילות.",
    price: "המחירים באתר מעודכנים ותקפים. אם יש לך שאלה ספציפית על מחיר, נציג אנושי יחזור אלייך בשעות הפעילות.",
    discount: "יש לנו מבצעים שוטפים שמתעדכנים באתר. לקוחות רשומים גם מקבלים הודעות על מבצעים מיוחדים וקופונים ישירות למייל 😊",
    contact: "כרגע אנחנו מחוץ לשעות הפעילות, אבל אפשר להשאיר פרטים ונציג אנושי יחזור אלייך בהקדם, או לשלוח הודעה בוואטסאפ."
  }
};

function getResponse(message, scenario = 'businessHours') {
  const lowerMessage = message.toLowerCase();
  const responses = SIMULATED_RESPONSES[scenario];
  
  // Hours & Availability
  if (lowerMessage.includes('שעות') || lowerMessage.includes('פתוח') || lowerMessage.includes('סגור') || lowerMessage.includes('מתי') || lowerMessage.includes('hours') || lowerMessage.includes('open')) {
    return responses.hours;
  }
  
  // Availability / Status
  if (lowerMessage.includes('מענה') || lowerMessage.includes('זמין') || lowerMessage.includes('עכשיו') || lowerMessage.includes('נציג')) {
    return responses.availability;
  }
  
  // Shipping
  if (lowerMessage.includes('משלוח') || lowerMessage.includes('ship') || lowerMessage.includes('delivery') || lowerMessage.includes('אספקה') || lowerMessage.includes('מתי מגיע')) {
    return responses.shipping;
  }
  
  // Returns
  if (lowerMessage.includes('החזרה') || lowerMessage.includes('להחזיר') || lowerMessage.includes('return') || lowerMessage.includes('refund') || lowerMessage.includes('זיכוי')) {
    return responses.return;
  }
  
  // Exchange
  if (lowerMessage.includes('החלפה') || lowerMessage.includes('להחליף') || lowerMessage.includes('exchange') || lowerMessage.includes('מידה אחרת')) {
    return responses.exchange;
  }
  
  // Order tracking
  if (lowerMessage.includes('הזמנה') || lowerMessage.includes('order') || lowerMessage.includes('track') || lowerMessage.includes('status') || lowerMessage.includes('סטטוס') || lowerMessage.includes('איפה ההזמנה')) {
    return responses.order;
  }
  
  // Payment
  if (lowerMessage.includes('תשלום') || lowerMessage.includes('payment') || lowerMessage.includes('לשלם') || lowerMessage.includes('כרטיס אשראי') || lowerMessage.includes('ביט') || lowerMessage.includes('פייבוקס')) {
    return responses.payment;
  }
  
  // Warranty
  if (lowerMessage.includes('אחריות') || lowerMessage.includes('warranty') || lowerMessage.includes('תקלה') || lowerMessage.includes('תיקון')) {
    return responses.warranty;
  }
  
  // Product info
  if (lowerMessage.includes('מוצר') || lowerMessage.includes('product') || lowerMessage.includes('item') || lowerMessage.includes('פריט')) {
    return responses.product;
  }
  
  // Availability
  if (lowerMessage.includes('במלאי') || lowerMessage.includes('available') || lowerMessage.includes('stock') || lowerMessage.includes('יש')) {
    return responses.availability;
  }
  
  // Price
  if (lowerMessage.includes('מחיר') || lowerMessage.includes('price') || lowerMessage.includes('כמה עולה') || lowerMessage.includes('עלות')) {
    return responses.price;
  }
  
  // Discount
  if (lowerMessage.includes('הנחה') || lowerMessage.includes('מבצע') || lowerMessage.includes('discount') || lowerMessage.includes('sale') || lowerMessage.includes('קופון')) {
    return responses.discount;
  }
  
  // Contact
  if (lowerMessage.includes('יצירת קשר') || lowerMessage.includes('contact') || lowerMessage.includes('טלפון') || lowerMessage.includes('מייל') || lowerMessage.includes('ליצור קשר')) {
    return responses.contact;
  }
  
  return responses.default;
}

export default function ChatInterface({ onClose, scenario = 'businessHours', proactiveMessage = null, isMaximized = false, onToggleMaximize }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [phoneNumbers, setPhoneNumbers] = useState({});
  const [contactTypes, setContactTypes] = useState({});
  const [sheetMethod, setSheetMethod] = useState(null);
  const [sheetValue, setSheetValue] = useState('');
  const [hasUserSentMessage, setHasUserSentMessage] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [flashWhatsApp, setFlashWhatsApp] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showHearts, setShowHearts] = useState(false);
  const [showInfoTooltip, setShowInfoTooltip] = useState(false);
  const [showHeaderMenu, setShowHeaderMenu] = useState(false);
  const headerMenuRef = useRef(null);
  const [orderFlowActive, setOrderFlowActive] = useState(false);
  const [orderFlowMessageId, setOrderFlowMessageId] = useState(null);
  const [accountPrompt, setAccountPrompt] = useState(null); // { messageId, hasExistingAccount, contact, accountContext, name? }
  // directFormMsgId: message id that has showDirectForm + formMode attached
  const [directFormMsgId, setDirectFormMsgId] = useState(null);
  // status: 'guest' | 'verified'; name: string | null; contact: string | null
  const [userIdentity, setUserIdentity] = useState({ status: 'guest', name: null, contact: null });
  const [showAccountDrawer, setShowAccountDrawer] = useState(false);
  const [quickActionProcessed, setQuickActionProcessed] = useState(false);
  
  // Order action flows
  const [checkOrderFormMsgId, setCheckOrderFormMsgId] = useState(null);
  const [editDetailsFormMsgId, setEditDetailsFormMsgId] = useState(null);
  const [orderActionFlowState, setOrderActionFlowState] = useState(null); // { type, selectedOrderId, messageId, step, selectedProduct?, selectedReason? }
  
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (infoRef.current && !infoRef.current.contains(e.target)) {
        setShowInfoTooltip(false);
      }
      if (headerMenuRef.current && !headerMenuRef.current.contains(e.target)) {
        setShowHeaderMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Send automatic first message on mount
    const sendInitialMessage = async () => {
      const isQuickAction = proactiveMessage && ['התייעצות', 'סטטוס הזמנה', 'החלפות / החזרות'].includes(proactiveMessage);
      
      // Skip initial greeting for quick actions - they'll add user message + Assis response
      if (isQuickAction) {
        return;
      }
      
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 1200));
      setIsTyping(false);
      
      const messageText = "היי, אני Assis 😊\nאפשר לשאול כאן ולקבל תשובות מיידיות.\nאם תרצי לדבר עם נציג,";

      const initialMsg = {
        id: Date.now(),
        text: messageText,
        boldSuffix: " תכניס את המספר ונשלח לך הודעת וואטסאפ.",
        isUser: false,
        timestamp: new Date(),
        isAI: true,
        showOrderCard: true,
      };
      setMessages([initialMsg]);
    };
    
    sendInitialMessage();
  }, [proactiveMessage]);

  // Handle quick action messages (from button clicks)
  useEffect(() => {
    const isQuickAction = proactiveMessage && ['התייעצות', 'סטטוס הזמנה', 'החלפות / החזרות'].includes(proactiveMessage);
    
    if (isQuickAction && !quickActionProcessed) {
      const handleQuickAction = async () => {
        setQuickActionProcessed(true);
        
        // Add user message with the action text
        const userMsg = {
          id: Date.now(),
          text: proactiveMessage,
          isUser: true,
          timestamp: new Date(),
        };
        setMessages([userMsg]);
        setHasUserSentMessage(true);
        
        // Wait a bit then trigger Assis response based on action
        await new Promise(r => setTimeout(r, 600));
        setIsTyping(true);
        await new Promise(r => setTimeout(r, 800));
        setIsTyping(false);
        
        // Determine Assis response based on the quick action
        let asisResponse = '';
        if (proactiveMessage === 'סטטוס הזמנה') {
          asisResponse = 'בשמחה 🙂\nאפשר להזין כאן את מספר ההזמנה ונבדוק עבורך';
        } else if (proactiveMessage === 'החלפות / החזרות') {
          asisResponse = 'בשמחה 🙂\nנעדכן אתך על תהליך ההחלפה או ההחזרה';
        } else if (proactiveMessage === 'התייעצות') {
          asisResponse = 'בשמחה 🙂\nמה עזרים בו בדיוק?';
        }
        
        const asisMsg = {
          id: Date.now() + 1,
          text: asisResponse,
          isUser: false,
          timestamp: new Date(),
          isAI: true,
        };
        setMessages(prev => [...prev, asisMsg]);
      };
      
      handleQuickAction();
    }
  }, [proactiveMessage, quickActionProcessed]);

  const handleNewMessage = async (text, imageUrl = null) => {
    // Hide WhatsApp continuation and suggestions permanently when user sends first message
    setShowWhatsApp(false);
    setShowSuggestions(false);
    
    // Add user message
    const userMessage = { 
      id: Date.now(), 
      text, 
      isUser: true,
      timestamp: new Date(),
      imageUrl
    };
    setMessages(prev => [...prev, userMessage]);
    setHasUserSentMessage(true);
    
    // Simulate typing
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 800));
    setIsTyping(false);

    // Add AI response
    const responseText = getResponse(text, scenario);
    const aiMessage = { 
      id: Date.now() + 1, 
      text: responseText, 
      isUser: false,
      timestamp: new Date(),
      isAI: true
    };
    setMessages(prev => [...prev, aiMessage]);
    
    // Show contact sheet only when user asks for a human agent
    const agentKeywords = ['נציג', 'אדם', 'בן אדם', 'אנושי', 'לדבר עם מישהו', 'עזרה', 'תעזור', 'support', 'human', 'agent', 'מישהו', 'תחבר', 'להתחבר'];
    if (agentKeywords.some(kw => text.toLowerCase().includes(kw))) {
      setShowWhatsApp(true);
      setFlashWhatsApp(true);
      setTimeout(() => setFlashWhatsApp(false), 4000);
    }

    // After 3rd message from guest, proactively offer to save the chat
    const userMsgCount = messages.filter(m => m.isUser).length + 1;
    if (userIdentity.status === 'guest' && userMsgCount === 3 && !messages.some(m => m.showAccountPrompt)) {
      setTimeout(async () => {
        setIsTyping(true);
        await new Promise(r => setTimeout(r, 1200));
        setIsTyping(false);
        const saveMsgId = Date.now() + 100;
        setMessages(prev => [...prev, {
          id: saveMsgId,
          text: 'רוצה ליצור חשבון כדי לשמור את השיחה שלך?',
          isUser: false, isAI: true,
          showAccountPrompt: true,
          timestamp: new Date(),
        }]);
        setAccountPrompt({ messageId: saveMsgId, hasExistingAccount: false, contact: '', accountContext: 'save_chat' });
      }, 2000);
    }

    // Demo: In business hours scenario, randomly simulate human agent joining (20% chance)
    if (scenario === 'businessHours' && Math.random() > 0.8 && messages.length > 2) {
      setTimeout(async () => {
        setIsTyping(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsTyping(false);
        
        const humanMessage = {
          id: Date.now() + 2,
          text: "היי, כאן נציג אנושי מצוות השירות 😊 ראיתי את השיחה ואשמח לעזור",
          isUser: false,
          timestamp: new Date(),
          isAI: false
        };
        setMessages(prev => [...prev, humanMessage]);
      }, 3000);
    }
  };

  const generateSummary = () => {
    const userMessages = messages.filter(m => m.isUser && m.text);
    if (userMessages.length === 0) return "דיברנו על שירות לקוחות ותמיכה";
    
    // Extract key topics from user messages
    const allText = userMessages.map(m => m.text.toLowerCase()).join(' ');
    let topic = "שירות לקוחות";
    
    if (allText.includes('משלוח') || allText.includes('ship')) topic = "משלוח והזמנות";
    else if (allText.includes('החזרה') || allText.includes('return')) topic = "החזרות ומדיניות";
    else if (allText.includes('מוצר') || allText.includes('product')) topic = "מידע על מוצרים";
    else if (allText.includes('תשלום') || allText.includes('payment')) topic = "אפשרויות תשלום";
    else if (allText.includes('הזמנה') || allText.includes('order')) topic = "מעקב אחר הזמנה";
    
    return topic;
  };

  const handleWhatsAppSubmit = async (messageId, phoneOverride = null, typeOverride = null) => {
    const contactType = typeOverride || contactTypes[messageId] || 'phone';
    const contact = phoneOverride || phoneNumbers[messageId];
    if (!contact?.trim()) return;

    const isEmail = contactType === 'email';

    setShowWhatsApp(false);

    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsTyping(false);

    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 2500);

    const topic = generateSummary();
    const summaryMsg = {
      id: Date.now(),
      text: isEmail
        ? `לפני שנעביר לנציג, הנה סיכום קצר:\nדיברנו על ${topic}.\nכל המידע הזה עובר עכשיו לנציג האנושי 😊`
        : `לפני שנעבור לוואטסאפ, הנה סיכום קצר:\nדיברנו על ${topic}.\nכל המידע הזה עובר עכשיו לנציג האנושי 😊`,
      isUser: false,
      timestamp: new Date(),
      isAI: true
    };
    setMessages(prev => [...prev, summaryMsg]);

    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsTyping(false);

    const confirmationMsg = {
      id: Date.now() + 1,
      text: isEmail
        ? `שלחנו לך מייל ל-${contact} 📧\nנציג אנושי יחזור אליך בקרוב`
        : "שלחנו לך הודעה בוואטסאפ 😊\nנציג אנושי ימשיך איתך שם",
      isUser: false,
      isConfirmation: true,
      timestamp: new Date(),
      isAI: false
    };
    setMessages(prev => [...prev, confirmationMsg]);

    if (userIdentity.status === 'guest' && !isEmail) {
      await new Promise(r => setTimeout(r, 1200));
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 900));
      setIsTyping(false);

      const hasAccount = mockCheckAccount(contact);
      const waName = mockGetName(contact);
      const waAccountMsgId = Date.now() + 20;
      const waAccountMsg = {
        id: waAccountMsgId,
        text: hasAccount
          ? `מצאנו חשבון על המספר הזה.\nרוצה להתחבר כ-${waName}?`
          : 'רוצה ליצור חשבון מהמספר הזה?',
        isUser: false,
        isAI: true,
        showAccountPrompt: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, waAccountMsg]);
      setAccountPrompt({ messageId: waAccountMsgId, hasExistingAccount: hasAccount, contact, accountContext: 'whatsapp' });
    }
  };

  const handleFaqClick = async (label, action) => {
    setShowSuggestions(false);
    setHasUserSentMessage(true);
    setShowWhatsApp(false);

    const userMsg = { id: Date.now(), text: label, isUser: true, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);

    await new Promise(r => setTimeout(r, 600));
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 900));
    setIsTyping(false);

    let responseText = '';
    if (action === 'shipping') {
      responseText = 'בשמחה 🙂\nכדי לבדוק את סטטוס ההזמנה שלך, הזיני כאן את הפרטים:';
    } else if (action === 'consult') {
      responseText = 'בשמחה 🙂\nבמה אוכל לעזור לך היום?';
    } else if (action === 'exchange') {
      responseText = 'החלפות אפשר לבצע בתוך 30 יום מקבלת המוצר 🙂\nאם המוצר לא מתאים או שיש בעיה, אשמח לעזור לך להתחיל בתהליך.\nמה ההזמנה שברצונך להחליף?';
    } else if (action === 'return') {
      responseText = 'מדיניות ההחזרות שלנו מאפשרת החזרה בתוך 30 יום מהרכישה 🙂\nהפריטים צריכים להיות לא משומשים ובאריזה המקורית.\nאשמח לעזור לך להתחיל בתהליך!';
    }

    const asisMsg = {
      id: Date.now() + 1,
      text: responseText,
      isUser: false,
      timestamp: new Date(),
      isAI: true,
      ...(action === 'shipping' ? { showOrderFlow: true } : {}),
    };
    setMessages(prev => [...prev, asisMsg]);

    if (action === 'shipping') {
      setOrderFlowMessageId(asisMsg.id);
      setOrderFlowActive(true);
    }

    setShowWhatsApp(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      handleNewMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleSuggestionClick = (text) => {
    handleNewMessage(text);
  };

  const handleOrderStatusActivate = async () => {
    setShowWhatsApp(false);
    setShowSuggestions(false);
    setHasUserSentMessage(true);

    // Logged-in user → show "My Orders"
    if (userIdentity.status === 'verified') {
      const userMsg = { id: Date.now(), text: 'הזמנות שלי 📦', isUser: true, isOrderAction: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);

      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);

      const assisMsg = {
        id: Date.now() + 1,
        text: `מצאתי את ההזמנות שלך 🙂`,
        isUser: false,
        isAI: true,
        showMyOrders: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assisMsg]);
      setShowWhatsApp(true);
      return;
    }

    // Guest user → check order status flow
    const userMsg = {
      id: Date.now(),
      text: 'איפה ההזמנה שלי 🚚',
      isUser: true,
      isOrderAction: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);

    setIsTyping(true);
    await new Promise(r => setTimeout(r, 900));
    setIsTyping(false);

    const assisMsg = {
      id: Date.now() + 1,
      text: 'בשמחה 🙂\nכדי לבדוק את סטטוס ההזמנה שלך, הזיני כאן את הפרטים:',
      isUser: false,
      isAI: true,
      showOrderFlow: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, assisMsg]);
    setOrderFlowMessageId(assisMsg.id);
    setOrderFlowActive(true);
    setShowWhatsApp(true);
  };

  const handleMyOrderAction = async (type, order) => {
    if (type === 'shipping_status') {
      const userMsg = { id: Date.now(), text: `סטטוס משלוח להזמנה #${order.orderNumber} 🚚`, isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: order.statusKey === 'shipped'
          ? `ההזמנה #${order.orderNumber} בדרך אלייך 🚚\nמשלוח משוער: ${order.estimatedDelivery}\n${order.shipmentInfo}`
          : `ההזמנה #${order.orderNumber} ${order.status} ✅`,
        isUser: false, isAI: true, isSystemNote: true, timestamp: new Date(),
      }]);
    } else if (type === 'return') {
      const userMsg = { id: Date.now(), text: `אני רוצה להחזיר או להחליף מוצר מההזמנה`, isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      const productSelectorMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: productSelectorMsgId,
        text: 'בשמחה 🙂\nאיזה מוצר תרצה להחזיר או להחליף?',
        isUser: false, isAI: true,
        showProductSelector: true,
        timestamp: new Date(),
      }]);
      setOrderActionFlowState({ type: 'return', selectedOrderId: order.id, messageId: productSelectorMsgId, step: 'product' });
    } else if (type === 'defect') {
      const userMsg = { id: Date.now(), text: `קיבלתי מוצר פגום מההזמנה #${order.orderNumber}`, isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      const defectMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: defectMsgId,
        text: 'מצטערים לשמוע 🙏\nאפשר לשלוח תמונה של המוצר ולכתוב בקצרה מה הבעיה?',
        isUser: false, isAI: true,
        showDefectForm: true,
        timestamp: new Date(),
      }]);
      setOrderActionFlowState({ type: 'defect', selectedOrderId: order.id, messageId: defectMsgId, step: 'form' });
    } else if (type === 'address') {
      const userMsg = { id: Date.now(), text: `אני רוצה לשנות את כתובת המשלוח`, isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      const addressMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: addressMsgId,
        text: 'אפשר להזין כאן את הכתובת החדשה ונבדוק אם עדיין ניתן לעדכן',
        isUser: false, isAI: true,
        showAddressForm: true,
        timestamp: new Date(),
      }]);
      setOrderActionFlowState({ type: 'address', selectedOrderId: order.id, messageId: addressMsgId, step: 'form' });
    } else if (type === 'question') {
      handleNewMessage(`יש לי שאלה על ההזמנה #${order.orderNumber}`);
    } else if (type === 'human') {
      handleNewMessage(`אני רוצה לדבר עם נציג בנוגע להזמנה #${order.orderNumber}`);
    }
  };

  const handleOrderFormSubmit = async ({ orderNum, contact }) => {
    // Deactivate the form so it stops rendering
    setOrderFlowActive(false);

    // 1. Inject user message bubble with submitted data
    const userMsg = {
      id: Date.now(),
      text: `בדיקת סטטוס הזמנה 📦\nמספר הזמנה: ${orderNum}\nטלפון: ${contact}`,
      isUser: true,
      isOrderSubmit: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);

    // 2. Typing pause
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1100));
    setIsTyping(false);

    // 3. Look up the order
    const found = MOCK_ORDERS[orderNum];

    if (found) {
      // Build a natural Assis summary text
      const statusLine = found.statusKey === 'shipped'
        ? `היא כרגע בדרך אלייך 🚚\nהמשלוח צפוי להגיע ב-${found.estimatedDelivery}.`
        : found.statusKey === 'delivered'
        ? 'היא כבר סופקה אלייך ✅'
        : 'היא כרגע בטיפול 🔄';

      const assisMsg = {
        id: Date.now() + 1,
        text: `מצאתי את ההזמנה שלך 🙂\n${statusLine}\nאפשר לראות את כל הפרטים כאן 👇`,
        isUser: false,
        isAI: true,
        orderResult: found,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assisMsg]);

      // After a short pause, handle account linking
      await new Promise(r => setTimeout(r, 1400));

      // --- Case: user is already verified ---
      if (userIdentity.status === 'verified') {
        const accountPhone = userIdentity.contact;
        const phoneMatch = accountPhone && contact && accountPhone.replace(/\D/g, '') === contact.replace(/\D/g, '');

        setIsTyping(true);
        await new Promise(r => setTimeout(r, 800));
        setIsTyping(false);

        if (phoneMatch) {
          // Auto-link
          const autoLinkMsg = {
            id: Date.now() + 50,
            text: `ההזמנה חוברה אוטומטית לחשבון שלך 🙂`,
            isUser: false,
            isAI: true,
            isSystemNote: true,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, autoLinkMsg]);
        } else {
          // Phone mismatch — show CTA card
          const ctaMsgId = Date.now() + 50;
          const ctaMsg = {
            id: ctaMsgId,
            text: '',
            isUser: false,
            isAI: true,
            showOrderLinkCta: true,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, ctaMsg]);
        }
        setShowWhatsApp(true);
        return;
      }

      // --- Case: guest user ---
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 900));
      setIsTyping(false);

      const hasAccount = mockCheckAccount(contact);
      const orderName = mockGetName(contact);
      const accountMsgId = Date.now() + 50;
      // Flow 3: if account exists, use order_login context for correct copy
      const orderAccountContext = hasAccount ? 'order_login' : 'order';
      const accountMsg = {
        id: accountMsgId,
        text: hasAccount
          ? `שמנו לב שיש לך כבר חשבון Assis 🙂\n\nרוצה להתחבר ולשמור את ההזמנה והשיחה?`
          : 'רוצה ליצור חשבון מהפרטים שכבר הזנת?\nנחבר אליו גם את ההזמנה.',
        isUser: false,
        isAI: true,
        showAccountPrompt: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, accountMsg]);
      setAccountPrompt({ messageId: accountMsgId, hasExistingAccount: hasAccount, contact, accountContext: orderAccountContext });
    } else {
      const notFoundMsg = {
        id: Date.now() + 1,
        text: 'לא הצלחתי למצוא הזמנה עם הפרטים האלה 😔\nכדאי לבדוק שוב או לדבר עם נציג שישמח לעזור.',
        isUser: false,
        isAI: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, notFoundMsg]);
    }
    setShowWhatsApp(true);
  };

  const handleIdentityLinked = (contact, hasExistingAccount, name, accountContext) => {
    const displayName = name || mockGetName(contact);
    setUserIdentity({ status: 'verified', name: displayName, contact });
    setAccountPrompt(null);

    // Post Assis success message
    let successText;
    if (accountContext === 'order_login' || (hasExistingAccount && accountContext === 'order')) {
      successText = `התחברת בהצלחה 🙂 וחיברנו את ההזמנה לחשבון שלך`;
    } else if (accountContext === 'login' || accountContext === 'signup_duplicate' || hasExistingAccount) {
      successText = 'התחברת בהצלחה 🙂';
    } else if (accountContext === 'order') {
      successText = 'מעולה 🙂 יצרנו עבורך חשבון וחיברנו אליו גם את ההזמנה';
    } else if (accountContext === 'save_chat') {
      successText = 'מעולה 🙂 יצרנו עבורך חשבון והשיחה נשמרה';
    } else {
      successText = 'מעולה 🙂 יצרנו עבורך חשבון';
    }

    setTimeout(async () => {
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: successText,
        isUser: false,
        isAI: true,
        isSystemNote: true,
        timestamp: new Date(),
      }]);
    }, 100);
  };

  const handleNewChat = () => {
    setMessages([]);
    setInputValue('');
    setIsTyping(false);
    setPhoneNumbers({});
    setHasUserSentMessage(false);
    setShowWhatsApp(true);
    setShowSuggestions(true);
    setShowHearts(false);
    setOrderFlowActive(false);
    setOrderFlowMessageId(null);
    setDirectFormMsgId(null);
    setUserIdentity({ status: 'guest', name: null, contact: null });
    setAccountPrompt(null);
    setShowAccountDrawer(false);
    // Re-trigger the initial greeting
    const sendInitialMessage = async () => {
      await new Promise(resolve => setTimeout(resolve, 400));
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsTyping(false);
      const messageText = proactiveMessage ||
        "היי, אני Assis 😊\nאפשר לשאול כאן ולקבל תשובות מיידיות.\nאם תרצי לדבר עם נציג אנושי, אפשר להמשיך בוואטסאפ בכל רגע.";
      setMessages([{
        id: Date.now(),
        text: messageText,
        isUser: false,
        timestamp: new Date(),
        isAI: true,
        showOrderCard: true,
      }]);
    };
    sendInitialMessage();
  };

  // ── Direct login / signup from AccountMenu ─────────────────────
  const handleMenuAction = async (action) => {
    if (action === 'login') {
      setShowWhatsApp(false);
      setShowSuggestions(false);
      const userMsg = { id: Date.now(), text: 'אני רוצה להתחבר לחשבון שלי', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setHasUserSentMessage(true);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 900));
      setIsTyping(false);
      const formMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: formMsgId,
        text: 'מה מספר הטלפון שלך? 📱\nנשלח קוד אימות כדי להתחבר.',
        isUser: false, isAI: true,
        showDirectForm: true, formMode: 'login',
        timestamp: new Date(),
      }]);
      setDirectFormMsgId(formMsgId);
      setShowWhatsApp(true);
    } else if (action === 'signup') {
      setShowWhatsApp(false);
      setShowSuggestions(false);
      const userMsg = { id: Date.now(), text: 'אני רוצה ליצור חשבון', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setHasUserSentMessage(true);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 900));
      setIsTyping(false);
      const formMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: formMsgId,
        text: 'מעולה! מלאי את הפרטים הבאים',
        isUser: false, isAI: true,
        showDirectForm: true, formMode: 'signup',
        timestamp: new Date(),
      }]);
      setDirectFormMsgId(formMsgId);
      setShowWhatsApp(true);
    } else if (action === 'my_orders') {
      const userMsg = { id: Date.now(), text: 'הזמנות שלי 📦', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: `מצאתי את ההזמנות שלך 🙂`,
        isUser: false, isAI: true, showMyOrders: true, timestamp: new Date(),
      }]);
    } else if (action === 'my_details') {
      const userMsg = { id: Date.now(), text: 'אני רוצה לראות את הפרטים שלי', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: `${userIdentity.name ? `שם: ${userIdentity.name}\n` : ''}${userIdentity.contact ? `טלפון: ${userIdentity.contact}` : ''}`,
        isUser: false, isAI: true, isSystemNote: true, timestamp: new Date(),
      }]);
    } else if (action === 'logout') {
      const userMsg = { id: Date.now(), text: 'התנתקות', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setUserIdentity({ status: 'guest', name: null, contact: null });
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 700));
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: 'התנתקת בהצלחה 👋\nתמיד אפשר להתחבר שוב מהתפריט',
        isUser: false, isAI: true, timestamp: new Date(),
      }]);
    } else if (action === 'check_order') {
      setShowWhatsApp(false);
      setShowSuggestions(false);
      const userMsg = { id: Date.now(), text: 'אני רוצה לבדוק הזמנה חדשה', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setHasUserSentMessage(true);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 900));
      setIsTyping(false);
      const formMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: formMsgId,
        text: 'בשמחה 🙂\nהזיני כאן את פרטי ההזמנה ונבדוק אותה עבורך',
        isUser: false, isAI: true,
        showCheckOrderForm: true,
        timestamp: new Date(),
      }]);
      setCheckOrderFormMsgId(formMsgId);
      setShowWhatsApp(true);
    } else if (action === 'edit_details') {
      setShowWhatsApp(false);
      setShowSuggestions(false);
      const userMsg = { id: Date.now(), text: 'אני רוצה לערוך את הפרטים שלי', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setHasUserSentMessage(true);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 900));
      setIsTyping(false);
      const formMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: formMsgId,
        text: 'בשמחה 🙂 עדכנו את הפרטים שלכם',
        isUser: false, isAI: true,
        showEditDetailsForm: true,
        timestamp: new Date(),
      }]);
      setEditDetailsFormMsgId(formMsgId);
      setShowWhatsApp(true);
    } else if (action === 'new_chat') {
      setShowWhatsApp(false);
      setShowSuggestions(false);
      const userMsg = { id: Date.now(), text: 'אני רוצה להתחיל צ׳אט חדש', isUser: true, timestamp: new Date() };
      setMessages(prev => [...prev, userMsg]);
      setHasUserSentMessage(true);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      // Clear messages but preserve identity
      setMessages([{
        id: Date.now() + 100,
        text: `היי ${userIdentity.name || 'שלום'} 😊\nאני כאן לעזור. מה תרצה לדעת?`,
        isUser: false,
        isAI: true,
        timestamp: new Date(),
        showOrderCard: true,
      }]);
      setShowWhatsApp(true);
    }
  };

  // ── Direct form submit (login phone check / signup) ─────────────
  const handleDirectFormSubmit = async ({ firstName, phone, email, google }) => {
    const capturedFormMsgId = directFormMsgId;
    setDirectFormMsgId(null);
    setMessages(prev => prev.map(m => m.id === capturedFormMsgId ? { ...m, showDirectForm: false } : m));

    // Google flow — show account prompt with google context (phone collection handled inside)
    if (google) {
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);
      const promptMsgId = Date.now() + 1;
      setMessages(prev => [...prev, {
        id: promptMsgId,
        text: 'כדי שנוכל לחבר הזמנות לחשבון שלך,\nנבקש גם מספר טלפון 📱',
        isUser: false, isAI: true,
        showAccountPrompt: true,
        timestamp: new Date(),
      }]);
      setAccountPrompt({
        messageId: promptMsgId,
        hasExistingAccount: false,
        contact: '',
        name: 'Google User',
        accountContext: 'login',
        skipPrompt: false,
        initialStep: 'google_phone',
      });
      return;
    }

    const isSignup = !!firstName;

    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsTyping(false);

    if (!isSignup) {
      // Login flow — check if account exists
      const hasAccount = mockCheckAccount(phone);
      const name = mockGetName(phone);
      const promptMsgId = Date.now() + 1;
      if (hasAccount) {
        // Flow 1: account found → show login confirm prompt
        setMessages(prev => [...prev, {
          id: promptMsgId,
          text: `מצאנו חשבון על המספר הזה 🙂\n\nרוצה להתחבר כ-${name}?`,
          isUser: false, isAI: true,
          showAccountPrompt: true,
          timestamp: new Date(),
        }]);
        setAccountPrompt({
          messageId: promptMsgId,
          hasExistingAccount: true,
          contact: phone,
          name,
          accountContext: 'login',
        });
      } else {
        // No account found — offer to create one
        setMessages(prev => [...prev, {
          id: promptMsgId,
          text: 'לא מצאנו חשבון על המספר הזה.\nרוצה ליצור חשבון חדש?',
          isUser: false, isAI: true,
          showAccountPrompt: true,
          timestamp: new Date(),
        }]);
        setAccountPrompt({
          messageId: promptMsgId,
          hasExistingAccount: false,
          contact: phone,
          name,
          accountContext: 'whatsapp',
        });
      }
    } else {
      // Signup flow — check if phone already has an account (Flow 2: duplicate detection)
      const hasAccount = mockCheckAccount(phone);
      const name = mockGetName(phone);
      const promptMsgId = Date.now() + 1;

      if (hasAccount) {
        // Flow 2: duplicate detected → offer to login instead
        setMessages(prev => [...prev, {
          id: promptMsgId,
          text: `נראה שכבר יש חשבון על המספר הזה 🙂\n\nרוצה להתחבר אליו במקום ליצור חשבון חדש?`,
          isUser: false, isAI: true,
          showAccountPrompt: true,
          timestamp: new Date(),
        }]);
        setAccountPrompt({
          messageId: promptMsgId,
          hasExistingAccount: true,
          contact: phone,
          name,
          accountContext: 'signup_duplicate',
        });
      } else {
        // No duplicate — go straight to OTP
        setMessages(prev => [...prev, {
          id: promptMsgId,
          text: `שלחנו קוד אימות לטלפון שלך 📲\nהזיני אותו כאן כדי להמשיך`,
          isUser: false, isAI: true,
          showAccountPrompt: true,
          timestamp: new Date(),
        }]);
        setAccountPrompt({
          messageId: promptMsgId,
          hasExistingAccount: false,
          contact: phone,
          name: firstName,
          accountContext: 'whatsapp',
          skipPrompt: true,
        });
      }
    }
  };

  const handleCheckOrderSubmit = async ({ orderNum, contact }) => {
    setCheckOrderFormMsgId(null);
    setMessages(prev => prev.map(m => m.id === checkOrderFormMsgId ? { ...m, showCheckOrderForm: false } : m));

    // 1. User message
    const userMsg = {
      id: Date.now(),
      text: `בדיקת הזמנה חדשה 📦\nמספר הזמנה: ${orderNum}\nטלפון / אימייל: ${contact}`,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);

    // 2. Typing
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1100));
    setIsTyping(false);

    // 3. Look up order
    const found = MOCK_ORDERS[orderNum];
    if (found) {
      const statusLine = found.statusKey === 'shipped'
        ? `היא כרגע בדרך אלייך 🚚\nהמשלוח צפוי להגיע ב-${found.estimatedDelivery}.`
        : found.statusKey === 'delivered'
        ? 'היא כבר סופקה אלייך ✅'
        : 'היא כרגע בטיפול 🔄';

      const assisMsg = {
        id: Date.now() + 1,
        text: `מצאתי את ההזמנה 🙂\n${statusLine}\nאפשר לראות את כל הפרטים כאן 👇`,
        isUser: false,
        isAI: true,
        orderResult: found,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assisMsg]);

      // Check if phone matches
      await new Promise(r => setTimeout(r, 1400));
      const accountPhone = userIdentity.contact;
      const phoneMatch = accountPhone && contact && accountPhone.replace(/\D/g, '') === contact.replace(/\D/g, '');

      setIsTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setIsTyping(false);

      if (phoneMatch) {
        // Auto-link
        const autoLinkMsg = {
          id: Date.now() + 50,
          text: `ההזמנה חוברה אוטומטית לחשבון שלך 🙂`,
          isUser: false,
          isAI: true,
          isSystemNote: true,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, autoLinkMsg]);
      } else {
        // Show link CTA
        const ctaMsgId = Date.now() + 50;
        const ctaMsg = {
          id: ctaMsgId,
          text: '',
          isUser: false,
          isAI: true,
          showOrderLinkCta: true,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, ctaMsg]);
      }
    } else {
      const notFoundMsg = {
        id: Date.now() + 1,
        text: 'לא הצלחתי למצוא הזמנה עם הפרטים האלה 😔\nכדאי לבדוק שוב או לדבר עם נציג שישמח לעזור.',
        isUser: false,
        isAI: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, notFoundMsg]);
    }
    setShowWhatsApp(true);
  };

  const handleEditDetailsSubmit = async ({ name, phone, email }) => {
    setEditDetailsFormMsgId(null);
    setMessages(prev => prev.map(m => m.id === editDetailsFormMsgId ? { ...m, showEditDetailsForm: false } : m));

    // User message
    const userMsg = {
      id: Date.now(),
      text: `עדכון פרטים\nשם: ${name}\nטלפון: ${phone}\nאימייל: ${email}`,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);

    setIsTyping(true);
    await new Promise(r => setTimeout(r, 900));
    setIsTyping(false);

    // Update identity
    setUserIdentity({ status: 'verified', name, contact: phone });

    const successMsg = {
      id: Date.now() + 1,
      text: 'הפרטים שלך עודכנו בהצלחה 🙂',
      isUser: false,
      isAI: true,
      isSystemNote: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, successMsg]);
    setShowWhatsApp(true);
  };

  const handleEmojiClick = () => {
    // Trigger native emoji picker (works on most modern browsers)
    const input = document.querySelector('input[type="text"]');
    if (input) {
      input.focus();
      // On mobile, this will show emoji keyboard
      // On desktop with supported browsers, user can still use OS emoji picker
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // For images, create a preview URL
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleNewMessage(file.name, e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      // For other files, just send the name
      handleNewMessage(`📎 ${file.name}`);
    }
    
    // Reset input
    e.target.value = '';
  };

  const formatTime = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const hours = d.getHours().toString().padStart(2, '0');
    const minutes = d.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const formatDateSeparator = () => {
    const today = new Date();
    const todayString = today.toLocaleDateString('he-IL');
    const isToday = new Date().toDateString() === new Date().toDateString();
    return isToday ? 'היום' : todayString;
  };

  return (
    <div className="flex flex-col h-full bg-white font-['Inter',system-ui,-apple-system,sans-serif] w-full max-w-md relative">
      <AccountDrawer
        isOpen={showAccountDrawer}
        onClose={() => setShowAccountDrawer(false)}
        userIdentity={userIdentity}
        onMenuAction={handleMenuAction}
        onUserAction={(text) => {
          setShowAccountDrawer(false);
          handleNewMessage(text);
        }}
        onOpenConversation={(conv) => {
          setShowAccountDrawer(false);
          // Open as a separate thread — reset chat to just this saved conversation
          setOrderFlowActive(false);
          setOrderFlowMessageId(null);
          setDirectFormMsgId(null);
          setAccountPrompt(null);
          setShowWhatsApp(false);
          setShowSuggestions(false);
          // Build mock saved thread messages
          const threadMessages = [
            {
              id: Date.now() - 4000,
              text: `שיחה שמורה עם ${conv.brand}\n${conv.timestamp}`,
              isUser: false,
              isAI: false,
              isSystemNote: true,
              isSavedThreadHeader: true,
              timestamp: new Date(),
            },
            ...(conv.mockMessages || [
              { id: Date.now() - 3000, text: conv.preview, isUser: false, isAI: true, timestamp: new Date(Date.now() - 3000) },
              { id: Date.now() - 2000, text: 'תודה על המידע', isUser: true, timestamp: new Date(Date.now() - 2000) },
              { id: Date.now() - 1000, text: 'בשמחה! אם יש עוד שאלות, אני כאן 😊', isUser: false, isAI: true, timestamp: new Date(Date.now() - 1000) },
            ]),
          ];
          setMessages(threadMessages);
          setHasUserSentMessage(true);
          setTimeout(async () => {
            setIsTyping(true);
            await new Promise(r => setTimeout(r, 700));
            setIsTyping(false);
            setMessages(prev => [...prev, {
              id: Date.now() + 1,
              text: `זוהי שיחה שמורה עם ${conv.brand}.\nאפשר להמשיך מכאן 😊`,
              isUser: false, isAI: true, isSystemNote: true, timestamp: new Date(),
            }]);
            setShowWhatsApp(true);
          }, 100);
        }}
      />

      {/* Header */}
      <div className={styles.chatHeader}>
        {/* Top row */}
        <div className={styles.headerTop}>
          <div className={styles.headerLogoSection}>
            <div className={styles.headerLogo}>
              <img
                src="https://cdn.phototourl.com/free/2026-04-21-f8b02c14-29a5-42a8-b44b-d3725a636745.png"
                alt="Logo"
              />
            </div>
            <div>
              <h2 className={styles.headerTitle}>Assis 💙 Roomi</h2>
            </div>
          </div>

          {/* Action buttons */}
          <div className={styles.headerActions}>
            {/* 3 dots menu */}
            <button className={styles.actionBtn} title="סגירה" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            </button>
            <div ref={headerMenuRef} style={{ position: 'relative' }}>
              <button
                className={styles.actionBtn}
                title="תפריט"
                onClick={() => setShowHeaderMenu(v => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>
                </svg>
              </button>
              <AnimatePresence>
                {showHeaderMenu && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '110%',
                      background: '#fff',
                      borderRadius: '10px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
                      border: '1px solid rgba(220,228,240,0.7)',
                      minWidth: '185px',
                      zIndex: 100,
                      overflow: 'hidden',
                      direction: 'rtl',
                    }}
                  >
                    {[
                      { label: 'איפוס שיחה', icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>, onClick: () => { handleNewChat(); setShowHeaderMenu(false); } },
                      { label: isMaximized ? 'הקטנה' : 'הגדלה', icon: isMaximized ? <Minimize2 size={12} color="#6b7280" /> : <Maximize2 size={12} color="#6b7280" />, onClick: () => { onToggleMaximize?.(); setShowHeaderMenu(false); } },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={item.onClick}
                        style={{ width: '100%', padding: '7px 12px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'right', fontSize: '11.5px', color: '#374151', display: 'flex', alignItems: 'center', gap: '7px', whiteSpace: 'nowrap' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f0f7ff'}
                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    ))}
                    <a
                      href="https://wa.me/1234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowHeaderMenu(false)}
                      style={{ display: 'flex', alignItems: 'center', gap: '7px', width: '100%', padding: '7px 12px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'right', fontSize: '11.5px', color: '#374151', textDecoration: 'none', whiteSpace: 'nowrap', boxSizing: 'border-box' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f0f7ff'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                      <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694e78143f0817c3781bdebb/0d6765d3f_pngwingcom1.png" width="13" height="13" style={{ flexShrink: 0 }} />
                      <span>מעבר לנציג בוואטסאפ</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>

      {/* WhatsApp Sticky Bar */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          padding: '5px 16px',
          backgroundColor: '#f0faf4',
          borderBottom: '1px solid #d1fae5',
          textDecoration: 'none',
          direction: 'rtl',
          flexShrink: 0,
        }}
      >
        <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694e78143f0817c3781bdebb/0d6765d3f_pngwingcom1.png" width="12" height="12" />
        <span style={{ fontSize: '10.5px', color: '#166534', fontWeight: 500 }}>זמינים גם בוואטסאפ ↗</span>
      </a>

      {/* Truck icon — sticky, outside scroll area */}
      {!orderFlowActive && !messages.some(m => m.showOrderFlow || m.isOrderSubmit || m.orderResult) && messages.some(m => m.showOrderCard && !m.isUser) && (
        <div className="absolute right-4 bottom-20 z-40 pointer-events-auto">
          <OrderStatusSideTab onActivate={handleOrderStatusActivate} />
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 pt-1 pb-4 bg-white relative overflow-x-hidden flex flex-col">

        {/* Heart Animation Layer */}
        <HeartAnimation show={showHearts} />

        {/* Spacer — pushes content towards bottom when chat is empty */}
        {messages.length <= 1 && (
          <div className="flex-1" />
        )}

        {/* Date Separator - only show above first message */}
        {messages.length > 0 && (
          <div className="flex justify-center py-1">
            <span className="text-[9px] text-gray-350 font-medium tracking-wide">
              {formatDateSeparator()}
            </span>
          </div>
        )}
        <div className="space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => {
            // Find the last Assis message (not user, not confirmation)
            const lastAssisMessageIndex = messages.map((m, i) => (!m.isUser && !m.isConfirmation) ? i : -1).filter(i => i !== -1).pop();
            const isLatestAssisMessage = index === lastAssisMessageIndex && showWhatsApp;
            
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ 
                  duration: 0.3, 
                  ease: [0.22, 1, 0.36, 1],
                  scale: { duration: 0.2 }
                }}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                {message.isUser ? (
                  // User message
                  <div className="flex items-end gap-2 max-w-[85%] flex-row-reverse">
                    <div className="flex flex-col gap-1.5 items-end">
                      {message.imageUrl && (
                        <div className="rounded-2xl overflow-hidden max-w-[250px]">
                          <img src={message.imageUrl} alt="Uploaded" className="w-full h-auto" />
                        </div>
                      )}

                      <div className="px-3 py-1.5 rounded-2xl relative rounded-br-md shadow-sm" style={{ direction: 'rtl', backgroundColor: '#026EE7' }}>
                        <div className="flex items-center gap-1.5">
                          {message.isOrderAction && (
                            <Truck className="w-3 h-3 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.75)' }} />
                          )}
                          {message.isOrderSubmit && (
                            <Package className="w-3 h-3 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.75)' }} />
                          )}
                          <p className="text-[11px] leading-[1.5] whitespace-pre-line font-normal text-white">{message.text}</p>
                        </div>
                        <span className="text-[8px] mt-0.5 block font-normal" style={{ color: 'rgba(255,255,255,0.7)' }}>
                          {formatTime(message.timestamp)}
                        </span>
                      </div>
                      {/* Identity badge below user bubble */}
                      <span
                        className="text-[9px] font-medium px-1.5 py-0.5 rounded-full self-end"
                        style={{
                          backgroundColor: userIdentity.status === 'verified' ? '#EFF6FF' : '#F3F4F6',
                          color: userIdentity.status === 'verified' ? '#026EE7' : '#9CA3AF',
                          border: userIdentity.status === 'verified' ? '1px solid #BFDBFE' : '1px solid #E5E7EB',
                        }}
                      >
                        {userIdentity.status === 'verified' && userIdentity.name ? userIdentity.name : 'אורח'}
                      </span>
                    </div>
                  </div>
                ) : (
                  // Assis message with two-row structure
                   <div className="flex flex-col gap-1 max-w-[85%]">
                    {/* Row 1: Heart avatar + Message bubble */}
                    <div className="flex items-end gap-2">
                      {/* Assis avatar - aligned to bottom of bubble */}
                      <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 self-end mb-1">
                        <img 
                          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694e78143f0817c3781bdebb/c23b81135_Assis8.png"
                          alt="Assis"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Message bubble with AI/Human icon inside */}
                           <div className="flex flex-col gap-1 items-start">
                             {message.imageUrl && (
                               <div className="rounded-2xl overflow-hidden max-w-[250px]">
                                 <img src={message.imageUrl} alt="Uploaded" className="w-full h-auto" />
                               </div>
                             )}

                             <div className="px-3 py-1.5 rounded-2xl relative rounded-bl-md" style={{ direction: 'rtl', backgroundColor: message.isSystemNote ? '#F0F9FF' : '#FFFFFF', borderColor: message.isSystemNote ? '#BAE6FD' : '#EBEBF0', border: `1px solid ${message.isSystemNote ? '#BAE6FD' : '#EBEBF0'}`, boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)', display: message.showOrderLinkCta && !message.text ? 'none' : undefined }}>
                               <p className="text-[11px] leading-[1.4] whitespace-pre-line font-normal" style={{ color: message.isSystemNote ? '#0369A1' : '#1F2937' }}>
                                 {message.text}
                                 {message.boldSuffix && (
                                   <span className="font-semibold"> {message.boldSuffix}</span>
                                 )}
                               </p>
                               <span className="text-[8px] mt-0.5 flex items-center gap-1" style={{ color: '#9CA3AF' }}>
                             {formatTime(message.timestamp)}
                             {message.isAI ? (
                              <Sparkles className="w-3 h-3 opacity-60" />
                             ) : (
                              <User className="w-3 h-3 opacity-60" />
                             )}
                             </span>
                             </div>

                        {/* Order Status Flow (input form) */}
                        {message.showOrderFlow && orderFlowActive && (
                          <OrderStatusFlow onSubmit={handleOrderFormSubmit} />
                        )}

                        {/* My Orders List — for logged-in users */}
                        {message.showMyOrders && (
                          <MyOrdersList onAction={handleMyOrderAction} />
                        )}

                        {/* Direct login / signup form */}
                        {message.showDirectForm && directFormMsgId === message.id && (
                          <InChatAccountForm
                            mode={message.formMode || 'login'}
                            onSubmit={handleDirectFormSubmit}
                            onUserAction={(text) => setMessages(prev => [...prev, { id: Date.now(), text, isUser: true, timestamp: new Date() }])}
                            onCancel={() => {
                              setDirectFormMsgId(null);
                              setMessages(prev => prev.map(m => m.id === message.id ? { ...m, showDirectForm: false } : m));
                            }}
                          />
                        )}

                        {/* Check Order Form */}
                        {message.showCheckOrderForm && checkOrderFormMsgId === message.id && (
                          <OrderCheckForm
                            onSubmit={handleCheckOrderSubmit}
                            onCancel={() => {
                              setCheckOrderFormMsgId(null);
                              setMessages(prev => prev.map(m => m.id === message.id ? { ...m, showCheckOrderForm: false } : m));
                            }}
                          />
                        )}

                        {/* Edit Details Form */}
                        {message.showEditDetailsForm && editDetailsFormMsgId === message.id && (
                          <EditDetailsForm
                            initialName={userIdentity.name || ''}
                            initialPhone={userIdentity.contact || ''}
                            initialEmail=""
                            onSubmit={handleEditDetailsSubmit}
                            onCancel={() => {
                              setEditDetailsFormMsgId(null);
                              setMessages(prev => prev.map(m => m.id === message.id ? { ...m, showEditDetailsForm: false } : m));
                            }}
                          />
                        )}

                        {/* Product Selector (returns) */}
                        {message.showProductSelector && orderActionFlowState?.step === 'product' && orderActionFlowState?.messageId === message.id && (
                          <ProductSelector
                            products={USER_MOCK_ORDERS.find(o => o.id === orderActionFlowState?.selectedOrderId)?.items || []}
                            onSelect={async (product) => {
                              const userMsg = { id: Date.now(), text: `${product.name} ₪${product.price}`, isUser: true, timestamp: new Date() };
                              setMessages(prev => [...prev.map(m => m.id === message.id ? { ...m, showProductSelector: false } : m), userMsg]);
                              setIsTyping(true);
                              await new Promise(r => setTimeout(r, 700));
                              setIsTyping(false);
                              const reasonMsgId = Date.now() + 1;
                              setMessages(prev => [...prev, {
                                id: reasonMsgId,
                                text: 'מה הסיבה?',
                                isUser: false, isAI: true,
                                showReturnReason: true,
                                timestamp: new Date(),
                              }]);
                              setOrderActionFlowState(prev => ({ ...prev, step: 'reason', messageId: reasonMsgId, selectedProduct: product }));
                            }}
                            onCancel={() => {
                              setOrderActionFlowState(null);
                              setMessages(prev => prev.map(m => m.id === message.id ? { ...m, showProductSelector: false } : m));
                            }}
                          />
                        )}

                        {/* Return Reason Selector */}
                        {message.showReturnReason && orderActionFlowState?.step === 'reason' && orderActionFlowState?.messageId === message.id && (
                          <ReturnReasonSelector
                            onSelect={async (reason) => {
                              const userMsg = { id: Date.now(), text: reason.label, isUser: true, timestamp: new Date() };
                              setMessages(prev => [...prev.map(m => m.id === message.id ? { ...m, showReturnReason: false } : m), userMsg]);
                              setIsTyping(true);
                              await new Promise(r => setTimeout(r, 800));
                              setIsTyping(false);
                              setMessages(prev => [...prev, {
                                id: Date.now() + 1,
                                text: `קיבלנו את בקשת ההחזרה שלך 🙂\nנציג שלנו יחזור אלייך בהקדם עם הנחיות המשך`,
                                isUser: false, isAI: true, isSystemNote: true, timestamp: new Date(),
                              }]);
                              setOrderActionFlowState(null);
                            }}
                            onCancel={() => {
                              setOrderActionFlowState(null);
                              setMessages(prev => prev.map(m => m.id === message.id ? { ...m, showReturnReason: false } : m));
                            }}
                          />
                        )}

                        {/* Defect Report Form */}
                        {message.showDefectForm && orderActionFlowState?.step === 'form' && orderActionFlowState?.type === 'defect' && orderActionFlowState?.messageId === message.id && (
                          <DefectReportForm
                            onSubmit={async (data) => {
                              const userMsg = { id: Date.now(), text: `דיווח על מוצר פגום\nתיאור: ${data.description}${data.imageUrl ? '\n📷 תמונה צורפה' : ''}`, isUser: true, timestamp: new Date() };
                              setMessages(prev => [...prev.map(m => m.id === message.id ? { ...m, showDefectForm: false } : m), userMsg]);
                              setIsTyping(true);
                              await new Promise(r => setTimeout(r, 900));
                              setIsTyping(false);
                              setMessages(prev => [...prev, {
                                id: Date.now() + 1,
                                text: 'קיבלנו את הדיווח שלך 🙂\nנציג שלנו יבדוק את המוצר ויחזור אלייך בהקדם',
                                isUser: false, isAI: true, isSystemNote: true, timestamp: new Date(),
                              }]);
                              setOrderActionFlowState(null);
                            }}
                            onCancel={() => {
                              setOrderActionFlowState(null);
                              setMessages(prev => prev.map(m => m.id === message.id ? { ...m, showDefectForm: false } : m));
                            }}
                          />
                        )}

                        {/* Address Change Form */}
                        {message.showAddressForm && orderActionFlowState?.step === 'form' && orderActionFlowState?.type === 'address' && orderActionFlowState?.messageId === message.id && (
                          <AddressChangeForm
                            onSubmit={async (data) => {
                              const userMsg = { id: Date.now(), text: `כתובת חדשה\n${data.street}\n${data.city}, ${data.zipCode}`, isUser: true, timestamp: new Date() };
                              setMessages(prev => [...prev.map(m => m.id === message.id ? { ...m, showAddressForm: false } : m), userMsg]);
                              setIsTyping(true);
                              await new Promise(r => setTimeout(r, 900));
                              setIsTyping(false);
                              setMessages(prev => [...prev, {
                                id: Date.now() + 1,
                                text: 'הכתובת עודכנה בהצלחה 🙂',
                                isUser: false, isAI: true, isSystemNote: true, timestamp: new Date(),
                              }]);
                              setOrderActionFlowState(null);
                            }}
                            onCancel={() => {
                              setOrderActionFlowState(null);
                              setMessages(prev => prev.map(m => m.id === message.id ? { ...m, showAddressForm: false } : m));
                            }}
                          />
                        )}

                        {/* Account Link Prompt — rendered below the account suggestion message */}
                        {message.showAccountPrompt && accountPrompt?.messageId === message.id && (
                         <AccountLinkPrompt
                           contact={accountPrompt.contact}
                           name={accountPrompt.name}
                           hasExistingAccount={accountPrompt.hasExistingAccount}
                           accountContext={accountPrompt.accountContext || 'order'}
                           initialStep={accountPrompt.initialStep || (accountPrompt.skipPrompt ? 'verify' : 'prompt')}
                           onDismiss={() => {
                             setAccountPrompt(null);
                           }}
                           onLinked={(contact, hasExisting, name) => handleIdentityLinked(contact, hasExisting, name, accountPrompt.accountContext || 'order')}
                           onUserAction={(text) => {
                             setMessages(prev => [...prev, {
                               id: Date.now(),
                               text,
                               isUser: true,
                               timestamp: new Date(),
                             }]);
                           }}
                           onVerificationRequested={() => {
                             setTimeout(async () => {
                               setIsTyping(true);
                               await new Promise(r => setTimeout(r, 800));
                               setIsTyping(false);
                               setMessages(prev => [...prev, {
                                 id: Date.now(),
                                 text: 'שלחנו קוד אימות לטלפון שלך 📲\nהזיני אותו כאן כדי להמשיך',
                                 isUser: false,
                                 isAI: true,
                                 timestamp: new Date(),
                               }]);
                             }, 100);
                           }}
                         />
                        )}

                        {/* Order Link CTA — for already-connected users with phone mismatch */}
                        {message.showOrderLinkCta && (
                          <OrderLinkCta
                            userName={userIdentity.name}
                            onLink={() => {
                              setMessages(prev => [
                                ...prev.map(m => m.id === message.id ? { ...m, showOrderLinkCta: false } : m),
                                {
                                  id: Date.now(),
                                  text: 'אני רוצה לקשר את ההזמנה לחשבון שלי',
                                  isUser: true,
                                  timestamp: new Date(),
                                },
                              ]);
                              setTimeout(async () => {
                                setIsTyping(true);
                                await new Promise(r => setTimeout(r, 700));
                                setIsTyping(false);
                                setMessages(prev => [...prev, {
                                  id: Date.now() + 1,
                                  text: 'ההזמנה חוברה בהצלחה לחשבון שלך',
                                  isUser: false,
                                  isAI: true,
                                  isSystemNote: true,
                                  timestamp: new Date(),
                                }]);
                              }, 100);
                            }}
                            onDismiss={() => {
                              setMessages(prev => [
                                ...prev.map(m => m.id === message.id ? { ...m, showOrderLinkCta: false } : m),
                                {
                                  id: Date.now(),
                                  text: 'לא עכשיו',
                                  isUser: true,
                                  timestamp: new Date(),
                                },
                              ]);
                            }}
                          />
                        )}

                        {/* Order Result Card — rendered below the Assis summary message */}
                        {message.orderResult && (
                          <OrderResult
                            order={message.orderResult}
                            onReset={() => {
                              setOrderFlowActive(true);
                              const reMsg = {
                                id: Date.now() + 10,
                                text: 'בשמחה! הזיני את פרטי ההזמנה ואבדוק עבורך 😊',
                                isUser: false,
                                isAI: true,
                                showOrderFlow: true,
                                timestamp: new Date(),
                              };
                              setMessages(prev => [...prev, reMsg]);
                            }}
                            onHuman={() => handleNewMessage('אני רוצה לדבר עם נציג אנושי')}
                          />
                        )}
                      </div>
                    </div>

                    {/* Row 2: WhatsApp continuation - BELOW everything */}

                    {isLatestAssisMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={flashWhatsApp
                          ? { opacity: 1, y: 0, scale: [1, 1.04, 1, 1.04, 1, 1.04, 1] }
                          : { opacity: 1, y: 0 }
                        }
                        transition={flashWhatsApp
                          ? { delay: 0.2, duration: 0.3, scale: { delay: 0.5, duration: 2, times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 1] } }
                          : { delay: 0.2, duration: 0.3 }
                        }
                        className="flex items-center pl-7"
                        style={flashWhatsApp ? { filter: 'drop-shadow(0 0 6px rgba(37,211,102,0.6))' } : {}}
                      >
                        {userIdentity.status === 'verified' && userIdentity.contact && (
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl border" style={{ borderColor: '#EBEBF0', backgroundColor: '#F9FAFB', boxShadow: '0 1px 2px rgba(0,0,0,0.03)' }}>
                              <span className="text-[11px]" style={{ color: '#6B7280' }}>📱</span>
                              <span className="text-[11px] font-medium" style={{ direction: 'ltr', color: '#1F2937' }}>{userIdentity.contact}</span>
                            </div>
                            <button
                              onClick={() => handleWhatsAppSubmit(message.id, userIdentity.contact)}
                              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-105 active:scale-95 transition-all"
                              style={{ backgroundColor: '#25D366', boxShadow: '0 2px 8px rgba(37,211,102,0.35)' }}
                            >
                              <img
                                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694e78143f0817c3781bdebb/0d6765d3f_pngwingcom1.png"
                                alt="WhatsApp"
                                className="w-4 h-4 object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                              />
                            </button>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
        </div>{/* end space-y-4 */}

        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-end gap-2"
            >
              <div className="w-7 h-7 flex items-center justify-center">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694e78143f0817c3781bdebb/c23b81135_Assis8.png"
                  alt="Assis"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="bg-slate-50/80 rounded-2xl rounded-bl-md px-3 py-1.5 border border-slate-100/70">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>{/* end flex-col messages container */}

      {/* Contact Sheet - floats above composer */}
      <AnimatePresence>
        {showWhatsApp && userIdentity.status !== 'verified' && (() => {
          const isPhone = sheetMethod === 'phone';
          const phoneValid = sheetValue.replace(/[^\d]/g, '').length >= 9;
          const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sheetValue);
          const canSubmit = isPhone ? phoneValid : emailValid;
          const latestAssisId = [...messages].reverse().find(m => !m.isUser)?.id;
          const WA_IMG = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694e78143f0817c3781bdebb/0d6765d3f_pngwingcom1.png';
          const WA_FILTER = 'brightness(0) saturate(100%) invert(40%) sepia(60%) saturate(400%) hue-rotate(100deg)';
          return (
            <motion.div
              key="contact-sheet"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white px-4 pt-2 pb-3"
              style={{ borderTop: '1px solid #F0F2F5' }}
            >
              {/* Handle */}
              <div className="flex justify-center mb-3">
                <button
                  onClick={() => { setShowWhatsApp(false); setSheetMethod(null); setSheetValue(''); }}
                  className="w-8 h-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                />
              </div>

              <AnimatePresence mode="wait">
                {/* Step 1 — בחירת שיטה */}
                {!sheetMethod && (
                  <motion.div key="choose"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-2"
                  >
                    {[
                      { id: 'phone', label: 'WhatsApp', border: '#BBF7D0', circleBg: '#DCFCE7',
                        icon: <img src={WA_IMG} alt="WA" className="w-3.5 h-3.5 object-contain" style={{ filter: WA_FILTER }} /> },
                      { id: 'email', label: 'Email', border: '#BFDBFE', circleBg: '#DBEAFE',
                        icon: <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="#2563EB"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> },
                    ].map(({ id, label, border, circleBg, icon }) => (
                      <button key={id}
                        onClick={() => setSheetMethod(id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border transition-all hover:opacity-80 active:scale-[0.98]"
                        style={{ borderColor: border, height: 32 }}
                      >
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: circleBg }}>
                          {icon}
                        </div>
                        <span className="text-[11px] font-medium text-gray-500">{label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* Step 2 — קלט */}
                {sheetMethod && (
                  <motion.div key="input"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleWhatsAppSubmit(latestAssisId, sheetValue, sheetMethod)}
                        disabled={!canSubmit}
                        className="flex items-center gap-1.5 px-3 rounded-lg flex-shrink-0 transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 active:scale-95"
                        style={{ backgroundColor: isPhone ? '#DCFCE7' : '#DBEAFE', height: 32 }}
                      >
                        {isPhone
                          ? <img src={WA_IMG} alt="WA" className="w-3 h-3 object-contain" style={{ filter: WA_FILTER }} />
                          : <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="#2563EB"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        }
                        <span style={{ fontSize: '11px', color: isPhone ? '#16A34A' : '#2563EB', fontWeight: 600 }}>שלח</span>
                      </button>
                      {isPhone ? (
                        <div className="flex flex-1 items-center bg-white border rounded-lg overflow-hidden" style={{ borderColor: '#E9EAEC', height: 32 }}>
                          <div className="flex items-center gap-1 px-2 flex-shrink-0" style={{ fontSize: '10px', color: '#9CA3AF' }}>
                            <span style={{ fontSize: '12px' }}>🇮🇱</span>
                            <span className="font-medium">+972</span>
                            <svg className="w-2 h-2" fill="none" viewBox="0 0 24 24" stroke="#D1D5DB"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                          </div>
                          <div style={{ width: 1, alignSelf: 'stretch', backgroundColor: '#E9EAEC', margin: '5px 0' }} />
                          <input autoFocus type="tel" placeholder="050-000-0000" value={sheetValue}
                            onChange={e => setSheetValue(e.target.value.replace(/[^\d-]/g, ''))}
                            className="flex-1 min-w-0 px-2 bg-transparent text-[11px] text-gray-700 focus:outline-none" style={{ direction: 'ltr' }} />
                        </div>
                      ) : (
                        <div className="flex flex-1 items-center bg-white border rounded-lg overflow-hidden" style={{ borderColor: '#E9EAEC', height: 32 }}>
                          <input autoFocus type="email" placeholder="you@example.com" value={sheetValue}
                            onChange={e => setSheetValue(e.target.value)}
                            className="flex-1 min-w-0 px-2.5 bg-transparent text-[11px] text-gray-700 focus:outline-none" style={{ direction: 'ltr' }} />
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => { setSheetMethod(null); setSheetValue(''); }}
                      className="text-[10px] text-gray-300 hover:text-gray-400 transition-colors text-center"
                    >
                      ← חזרה
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Composer */}
      <div className="px-5 pb-2 pt-2 bg-white relative" style={{ borderTop: '1px solid #D9E6FB' }}>
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          {/* Send Button (on left) */}
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all flex-shrink-0"
            style={{ backgroundColor: '#026EE7' }}
          >
            <Send className="w-3.5 h-3.5" />
          </button>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,application/pdf,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />

          {/* Text Input Container */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (e.target.value.trim()) {
                  setShowSuggestions(false);
                }
              }}
              placeholder="כתבו כאן הודעה…"
              className="w-full px-11 py-2 bg-white border rounded-2xl text-gray-900 focus:outline-none focus:ring-1.5 focus:border-blue-300 transition-all text-[11px] font-normal"
              style={{ borderColor: '#D9E6FB', color: '#1F2937' }}
              onFocus={(e) => e.target.style.borderColor = '#026EE7'}
              onBlur={(e) => e.target.style.borderColor = '#D9E6FB'}
              style={{ direction: 'rtl', textAlign: 'right' }}
            />
            {/* Plus Button (inside input on left) */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:scale-110 transition-all"
            >
              <Plus className="w-5 h-5" />
            </button>
            {/* Emoji Button (inside input on right) */}
            <button
              type="button"
              onClick={handleEmojiClick}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:scale-110 transition-all"
            >
              <Smile className="w-5 h-5" />
            </button>
          </div>
        </form>
        </div>

        {/* Footer Signature */}
         <div className="py-1 flex items-center justify-center">
         <p className="text-[9px] text-gray-400 font-medium">
          Cared by Assis 💙
        </p>
        </div>
        </div>
        );
}
