import { useState, useCallback, useRef, useEffect } from 'react';
import { chemicals, getChemicalById } from '../data/chemicals';

export const STEPS = {
  IDLE: 'IDLE',
  SELECTING_CHEMICAL: 'SELECTING_CHEMICAL',
  SELECTING_QUANTITY: 'SELECTING_QUANTITY',
  CONFIRMING_BOOKING: 'CONFIRMING_BOOKING',
  BOOKING_CONFIRMED: 'BOOKING_CONFIRMED',
};

// Initial welcome message from ChemBot
const getWelcomeMessage = () => ({
  id: 'msg_welcome',
  sender: 'bot',
  text: 'Hello! I am ChemBot, your automated chemical ordering assistant. 🧪\n\nI can help you browse, check stock availability, and place orders for laboratory chemicals safely. What would you like to do today?',
  timestamp: new Date(),
  quickReplies: ['🧪 Browse Chemicals', '📦 Order History', '⚠️ Safety Guides', '💬 Help'],
});

export const useChatState = () => {
  const [messages, setMessages] = useState([getWelcomeMessage()]);
  const [isTyping, setIsTyping] = useState(false);
  const [bookingSession, setBookingSession] = useState({
    step: STEPS.IDLE,
    selectedChemicalId: null,
    quantity: null,
    totalPrice: null,
  });

  const typingTimeoutRef = useRef(null);

  // Clean up timeouts
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  // Helper to append a user message
  const appendUserMessage = useCallback((text) => {
    const userMsg = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    return userMsg;
  }, []);

  // Helper to append a bot message with simulated typing
  const appendBotMessage = useCallback((text, options = {}, delay = 1200) => {
    setIsTyping(true);
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      const botMsg = {
        id: `msg_bot_${Date.now()}`,
        sender: 'bot',
        text,
        timestamp: new Date(),
        ...options,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delay);
  }, []);

  // Handle messages and actions
  const sendMessage = useCallback((text, payload = null) => {
    if (!text.trim() && !payload) return;

    // 1. Add the user message to chat UI
    appendUserMessage(text);

    // 2. Determine chemical details if in session
    const selectedChemical = bookingSession.selectedChemicalId 
      ? getChemicalById(bookingSession.selectedChemicalId) 
      : null;

    // 3. Process the state transitions based on text or actions
    
    // Global Commands (Can cancel anytime, unless already confirmed)
    const lowerText = text.toLowerCase().trim();
    const isCancelCommand = lowerText === 'cancel' || lowerText === 'restart' || text === '❌ Cancel';
    const isReturnHomeCommand = text === '🏠 Return to Home';
    
    if (isCancelCommand || (isReturnHomeCommand && bookingSession.step !== STEPS.BOOKING_CONFIRMED)) {
      setBookingSession({
        step: STEPS.IDLE,
        selectedChemicalId: null,
        quantity: null,
        totalPrice: null,
      });
      appendBotMessage('Booking cancelled. What else can I assist you with today?', {
        quickReplies: ['🧪 Browse Chemicals', '📦 Order History', '⚠️ Safety Guides', '💬 Help'],
      });
      return;
    }

    if (text === '🧪 Start New Booking') {
      setBookingSession({
        step: STEPS.SELECTING_CHEMICAL,
        selectedChemicalId: null,
        quantity: null,
        totalPrice: null,
      });
      appendBotMessage('Sure! Here are the high-purity chemicals currently available in our digital inventory. Select one to begin your booking:', {
        customComponent: 'chemical_list',
        quickReplies: ['❌ Cancel'],
      });
      return;
    }

    // Step Machine Handling
    switch (bookingSession.step) {
      case STEPS.IDLE:
        // Handle Welcome commands
        if (lowerText.includes('browse') || lowerText.includes('book') || text === '🧪 Browse Chemicals') {
          setBookingSession({
            step: STEPS.SELECTING_CHEMICAL,
            selectedChemicalId: null,
            quantity: null,
            totalPrice: null,
          });
          appendBotMessage('Sure! Here are the high-purity chemicals currently available in our digital inventory. Select one to begin your booking:', {
            customComponent: 'chemical_list',
            quickReplies: ['❌ Cancel'],
          });
        } else if (lowerText.includes('history') || text === '📦 Order History') {
          appendBotMessage('Here is your chemical booking history:\n\n📅 **2026-06-15**\n🧪 Ethanol, Absolute - 10 L\n✅ Delivered (CC-4820X)\n\n📅 **2026-05-02**\n🧪 Acetone - 5 L\n✅ Delivered (CC-1093Z)', {
            quickReplies: ['🧪 Browse Chemicals', '⚠️ Safety Guides', '💬 Help'],
          });
        } else if (lowerText.includes('safety') || lowerText.includes('hazard') || text === '⚠️ Safety Guides') {
          appendBotMessage('🛡️ **SV Chemtex Safety Notice**:\nAll chemical handlers must wear appropriate PPE (safety goggles, lab coat, gloves) and keep neutralizing agents nearby.\n\nHazard Code Meanings:\n🔥 **Flammable**: Keep away from heat, sparks, open flames.\n⚠️ **Corrosive**: Causes severe skin burns and eye damage.\n💀 **Toxic**: Harmful if logged, swallowed, or on skin.\n💥 **Irritant**: May cause allergic skin reactions or irritation.', {
            quickReplies: ['🧪 Browse Chemicals', '📦 Order History', '💬 Help'],
          });
        } else if (lowerText.includes('help') || text === '💬 Help') {
          appendBotMessage('I can guide you step-by-step to book lab chemicals safely.\n\nTry commands like:\n• "browse" - view current stock\n• "safety" - read hazard codes\n• "history" - view previous bookings', {
            quickReplies: ['🧪 Browse Chemicals', '📦 Order History', '⚠️ Safety Guides'],
          });
        } else {
          appendBotMessage('I didn\'t quite catch that. Would you like me to show you the chemicals catalog?', {
            quickReplies: ['🧪 Browse Chemicals', '⚠️ Safety Guides', '💬 Help'],
          });
        }
        break;

      case STEPS.SELECTING_CHEMICAL:
        // User could click the "Select" button on ChemicalCard which sends payload: { action: 'select_chemical', chemicalId }
        if (payload && payload.action === 'select_chemical') {
          const chem = getChemicalById(payload.chemicalId);
          if (chem) {
            setBookingSession({
              step: STEPS.SELECTING_QUANTITY,
              selectedChemicalId: chem.id,
              quantity: null,
              totalPrice: null,
            });
            appendBotMessage(`Excellent choice. You selected **${chem.name}** (${chem.formula}, purity: ${chem.purity}).\n\nPlease select or enter the quantity you require in **${chem.unit}**:`, {
              quickReplies: [`1 ${chem.unit}`, `5 ${chem.unit}`, `10 ${chem.unit}`, `50 ${chem.unit}`, '⬅️ Change Chemical', '❌ Cancel'],
            });
          }
        } else {
          // Fallback: try to match chemical by name in typing
          const matched = chemicals.find(c => lowerText.includes(c.name.toLowerCase()) || lowerText.includes(c.formula.toLowerCase()));
          if (matched) {
            setBookingSession({
              step: STEPS.SELECTING_QUANTITY,
              selectedChemicalId: matched.id,
              quantity: null,
              totalPrice: null,
            });
            appendBotMessage(`Great. You selected **${matched.name}** (${matched.formula}).\n\nPlease select or enter the quantity you require in **${matched.unit}**:`, {
              quickReplies: [`1 ${matched.unit}`, `5 ${matched.unit}`, `10 ${matched.unit}`, `50 ${matched.unit}`, '⬅️ Change Chemical', '❌ Cancel'],
            });
          } else {
            appendBotMessage('Please select one of the chemicals from the catalog list above, or click "Cancel" to abort.', {
              customComponent: 'chemical_list',
              quickReplies: ['❌ Cancel'],
            });
          }
        }
        break;

      case STEPS.SELECTING_QUANTITY:
        if (text === '⬅️ Change Chemical') {
          setBookingSession({
            step: STEPS.SELECTING_CHEMICAL,
            selectedChemicalId: null,
            quantity: null,
            totalPrice: null,
          });
          appendBotMessage('No problem, select a different chemical from the catalog:', {
            customComponent: 'chemical_list',
            quickReplies: ['❌ Cancel'],
          });
          return;
        }

        // Extract numbers from input (e.g. "5 L" -> 5)
        const numericVal = parseFloat(text.replace(/[^\d.]/g, ''));
        if (isNaN(numericVal) || numericVal <= 0) {
          appendBotMessage(`Please enter a valid positive number representing the quantity in **${selectedChemical?.unit || 'units'}**:`, {
            quickReplies: [`1 ${selectedChemical?.unit}`, `5 ${selectedChemical?.unit}`, `10 ${selectedChemical?.unit}`, '⬅️ Change Chemical', '❌ Cancel'],
          });
        } else {
          const totalCost = selectedChemical.pricePerUnit * numericVal;
          setBookingSession((prev) => ({
            ...prev,
            step: STEPS.CONFIRMING_BOOKING,
            quantity: numericVal,
            totalPrice: totalCost,
          }));
          appendBotMessage('Perfect. I have drafted your chemical booking request. Please review the details below before confirming the order:', {
            customComponent: 'booking_summary',
            props: {
              chemicalId: selectedChemical.id,
              quantity: numericVal,
              totalPrice: totalCost,
            },
            quickReplies: ['✅ Confirm Booking', '⬅️ Edit Quantity', '❌ Cancel'],
          });
        }
        break;

      case STEPS.CONFIRMING_BOOKING:
        if (text === '⬅️ Edit Quantity') {
          setBookingSession((prev) => ({
            ...prev,
            step: STEPS.SELECTING_QUANTITY,
            quantity: null,
            totalPrice: null,
          }));
          appendBotMessage(`Edit Quantity. Please enter the quantity you require in **${selectedChemical?.unit || 'units'}**:`, {
            quickReplies: [`1 ${selectedChemical?.unit}`, `5 ${selectedChemical?.unit}`, `10 ${selectedChemical?.unit}`, '⬅️ Change Chemical', '❌ Cancel'],
          });
        } else if (text === '✅ Confirm Booking' || lowerText.includes('confirm') || lowerText.includes('yes') || lowerText.includes('ok')) {
          const orderId = `CC-${Math.floor(10000 + Math.random() * 90000)}-${new Date().getFullYear()}`;
          setBookingSession((prev) => ({
            ...prev,
            step: STEPS.BOOKING_CONFIRMED,
          }));
          
          appendBotMessage(`🎉 **Booking Confirmed!**\n\nYour order ID is **${orderId}**.\n\nWe have reserved **${bookingSession.quantity} ${selectedChemical?.unit}** of **${selectedChemical?.name}** for you. Our safety dispatchers will prepare the specialized shipment. Estimated delivery: 2-3 business days.`, {
            quickReplies: ['🧪 Start New Booking', '🏠 Return to Home'],
          });
        } else {
          appendBotMessage('Please confirm the booking or cancel the draft using the buttons below:', {
            customComponent: 'booking_summary',
            props: {
              chemicalId: selectedChemical.id,
              quantity: bookingSession.quantity,
              totalPrice: bookingSession.totalPrice,
            },
            quickReplies: ['✅ Confirm Booking', '⬅️ Edit Quantity', '❌ Cancel'],
          });
        }
        break;

      case STEPS.BOOKING_CONFIRMED:
        if (text === '🧪 Start New Booking' || lowerText.includes('new') || lowerText.includes('book')) {
          setBookingSession({
            step: STEPS.SELECTING_CHEMICAL,
            selectedChemicalId: null,
            quantity: null,
            totalPrice: null,
          });
          appendBotMessage('Here is the chemicals catalog. Select a product to begin booking:', {
            customComponent: 'chemical_list',
            quickReplies: ['❌ Cancel'],
          });
        } else {
          setBookingSession({
            step: STEPS.IDLE,
            selectedChemicalId: null,
            quantity: null,
            totalPrice: null,
          });
          appendBotMessage('Welcome back to the main menu. What would you like to do next?', {
            quickReplies: ['🧪 Browse Chemicals', '📦 Order History', '⚠️ Safety Guides', '💬 Help'],
          });
        }
        break;

      default:
        break;
    }
  }, [bookingSession, appendUserMessage, appendBotMessage]);

  return {
    messages,
    isTyping,
    bookingSession,
    sendMessage,
  };
};
