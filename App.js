import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, Pressable, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { useChatState, STEPS } from './src/hooks/useChatState';
import Header from './src/components/Header';
import MessageList from './src/components/MessageList';
import QuickReplies from './src/components/QuickReplies';
import InputBar from './src/components/InputBar';
import { colors, typography } from './src/theme/colors';
import { chemicals } from './src/data/chemicals';
import HomeDashboard from './src/components/HomeDashboard';
import OrderHistoryView from './src/components/OrderHistoryView';
import PaymentDueView from './src/components/PaymentDueView';
import NotificationsView from './src/components/NotificationsView';
import SplashScreen from './src/components/SplashScreen';
import AuthScreen from './src/components/AuthScreen';

export default function App() {
  const { messages, isTyping, bookingSession, sendMessage } = useChatState();
  const [authState, setAuthState] = useState('splash'); // 'splash', 'login', 'authenticated'
  const [currentScreen, setCurrentScreen] = useState('home');
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [pendingPayments, setPendingPayments] = useState(2);

  // Derive total orders: 5 (initial mock) + confirmed bookings from chat
  const confirmedBookingsCount = messages.filter(
    (m) => m.text && m.text.includes('Booking Confirmed!')
  ).length;
  const totalOrdersCount = 5 + confirmedBookingsCount;

  // Helper to determine placeholder text based on the active dialogue step
  const getInputPlaceholder = () => {
    switch (bookingSession.step) {
      case STEPS.SELECTING_CHEMICAL:
        return 'Select a chemical above...';
      case STEPS.SELECTING_QUANTITY:
        return 'Enter quantity (number)...';
      case STEPS.CONFIRMING_BOOKING:
        return 'Use buttons to confirm/cancel...';
      case STEPS.BOOKING_CONFIRMED:
        return 'Select start new booking...';
      default:
        return 'Ask ChemBot to order chemicals...';
    }
  };

  // Handler for custom actions like card clicks
  const handleSelectChemical = (chemicalId) => {
    const chem = chemicals.find(c => c.id === chemicalId);
    const displayName = chem ? chem.name : 'chemical';
    sendMessage(`I want to book ${displayName}`, {
      action: 'select_chemical',
      chemicalId,
    });
  };

  const handleConfirmBooking = () => {
    sendMessage('✅ Confirm Booking');
  };

  const handleCancelBooking = () => {
    sendMessage('❌ Cancel');
  };

  // Determine current active suggestions/replies to show
  const currentQuickReplies = messages[messages.length - 1]?.quickReplies || [];

  // Get dynamic header configuration depending on active screen
  const getHeaderProps = () => {
    switch (currentScreen) {
      case 'chat':
        return {
          title: 'ChemBot Chat',
          subtitle: 'AI Order Compliance Assistant',
          avatar: '🤖',
          showBack: true,
          onBack: () => setCurrentScreen('home'),
        };
      case 'history':
        return {
          title: 'Order History',
          subtitle: 'Compliance Record Log',
          avatar: '📦',
          showBack: true,
          onBack: () => setCurrentScreen('home'),
        };
      case 'payments':
        return {
          title: 'Settlement Console',
          subtitle: 'Invoice & Accounting Portal',
          avatar: '💳',
          showBack: true,
          onBack: () => setCurrentScreen('home'),
        };
      case 'notifications':
        return {
          title: 'Security Feed',
          subtitle: 'Real-time hazard notifications',
          avatar: '🔔',
          showBack: true,
          onBack: () => setCurrentScreen('home'),
        };
      case 'home':
      default:
        return {
          title: 'SV Chemtex Portal',
          subtitle: 'Secure Laboratory Connection',
          avatar: '🔬',
          showBack: false,
        };
    }
  };

  const headerProps = getHeaderProps();

  const renderScreenContent = () => {
    switch (currentScreen) {
      case 'chat':
        return (
          <View style={styles.flexContainer}>
            {/* Dynamic Scrollable Chat Bubble Feed */}
            <View style={styles.feedContainer}>
              {/* Glowing Aura Spheres */}
              <View style={styles.glow1} pointerEvents="none" />
              <View style={styles.glow2} pointerEvents="none" />
              
              <MessageList
                messages={messages}
                isTyping={isTyping}
                selectedChemicalId={bookingSession.selectedChemicalId}
                onSelectChemical={handleSelectChemical}
                onConfirmBooking={handleConfirmBooking}
                onCancelBooking={handleCancelBooking}
              />
            </View>

            {/* Suggestion / Option Pills Section */}
            {currentQuickReplies.length > 0 && (
              <QuickReplies
                replies={currentQuickReplies}
                onReplyPress={(replyText) => sendMessage(replyText)}
              />
            )}

            {/* Message Input Footer bar */}
            <InputBar
              onSend={(text) => sendMessage(text)}
              placeholderText={getInputPlaceholder()}
            />
          </View>
        );
      case 'history':
        return <OrderHistoryView onBackToHome={() => setCurrentScreen('home')} />;
      case 'payments':
        return (
          <PaymentDueView
            onPaymentProcessed={() => setPendingPayments((prev) => Math.max(0, prev - 1))}
          />
        );
      case 'notifications':
        return (
          <NotificationsView
            onNotificationsChanged={(unreadCount) => setUnreadNotifications(unreadCount)}
          />
        );
      case 'home':
      default:
        return (
          <HomeDashboard
            onNavigate={(screenId) => setCurrentScreen(screenId)}
            onLogout={() => {
              setCurrentScreen('home'); // Reset back to home view for next session
              setAuthState('login');    // Transition back to login portal
            }}
            stats={{
              pendingPaymentsCount: pendingPayments,
              unreadNotificationsCount: unreadNotifications,
              totalOrdersCount,
            }}
          />
        );
    }
  };

  const renderBottomNavBar = () => {
    const tabs = [
      { id: 'home', label: 'Home', icon: '🏠' },
      { id: 'chat', label: 'Chat', icon: '💬' },
      { id: 'history', label: 'History', icon: '📦' },
      { id: 'payments', label: 'Payments', icon: '💳', badge: pendingPayments },
      { id: 'notifications', label: 'Alerts', icon: '🔔', badge: unreadNotifications },
    ];

    return (
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = currentScreen === tab.id;
          return (
            <Pressable
              key={tab.id}
              style={styles.navTab}
              onPress={() => setCurrentScreen(tab.id)}
            >
              <View style={styles.tabIconContainer}>
                <Text style={[styles.tabIcon, isActive && styles.tabIconActive]}>
                  {tab.icon}
                </Text>
                {tab.badge > 0 && (
                  <View style={styles.tabBadge}>
                    <Text style={styles.tabBadgeText}>{tab.badge}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  };

  if (authState === 'splash') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" backgroundColor={colors.background} />
        <SplashScreen onFinish={() => setAuthState('login')} />
      </SafeAreaView>
    );
  }

  if (authState === 'login') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" backgroundColor={colors.background} />
        <AuthScreen onLoginSuccess={() => setAuthState('authenticated')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" backgroundColor={colors.surface} />
      
      <View style={styles.container}>
        {/* Header Branding & Status Indicator */}
        <Header
          showBack={headerProps.showBack}
          onBack={headerProps.onBack}
          title={headerProps.title}
          subtitle={headerProps.subtitle}
          avatar={headerProps.avatar}
        />

        <KeyboardAvoidingView
          style={styles.mainContent}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
          {renderScreenContent()}
        </KeyboardAvoidingView>

        {/* Bottom Tab Bar Navigation */}
        {renderBottomNavBar()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#05070B', // Darker background outside web container
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignSelf: 'center',
    width: '100%',
    ...Platform.select({
      web: {
        maxWidth: 500,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        boxShadow: '0px 0px 30px rgba(0, 0, 0, 0.60)',
        height: '100%',
      },
    }),
  },
  mainContent: {
    flex: 1,
  },
  flexContainer: {
    flex: 1,
  },
  feedContainer: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  glow1: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(20, 184, 166, 0.06)',
    ...Platform.select({
      web: {
        filter: 'blur(50px)',
      },
    }),
  },
  glow2: {
    position: 'absolute',
    bottom: 80,
    left: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(79, 70, 229, 0.05)',
    ...Platform.select({
      web: {
        filter: 'blur(50px)',
      },
    }),
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    justifyContent: 'space-around',
    ...Platform.select({
      ios: {
        height: 84,
        paddingBottom: 24,
        alignItems: 'flex-start',
        paddingTop: 8,
      },
      android: {
        height: 104,
        paddingBottom: 44,
        alignItems: 'flex-start',
        paddingTop: 12,
      },
      default: {
        height: 60,
        paddingBottom: 0,
        alignItems: 'center',
      },
    }),
  },
  navTab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabIconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 20,
    opacity: 0.5,
  },
  tabIconActive: {
    opacity: 1.0,
  },
  tabBadge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: colors.hazard.flammable,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  tabBadgeText: {
    color: colors.white,
    fontSize: 9,
    fontWeight: typography.weightBold,
  },
  tabLabel: {
    color: colors.textSecondary,
    fontSize: 9,
    marginTop: 4,
    fontWeight: typography.weightMedium,
  },
  tabLabelActive: {
    color: colors.primaryLight,
    fontWeight: typography.weightBold,
  },
});

