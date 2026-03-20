import React, { useState, createContext, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const AuthContext = createContext();
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const categories = ['Pizza', 'Burger', 'Steak'];
const popular = ['Food 1', 'Food 2'];
const sale = ['Sale 1', 'Sale 2'];

const CustomTextInput = ({ label, ...props }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput style={styles.input} placeholderTextColor="#999" {...props} />
  </View>
);

const IconButton = ({ title, icon, bg = '#fff', color = '#000' }) => (
  <TouchableOpacity style={[styles.socialBtn, { backgroundColor: bg }]}>
    <Ionicons name={icon} size={18} color={color} />
    <Text style={[styles.socialText, { color }]}>{title}</Text>
  </TouchableOpacity>
);

const SectionHeader = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.viewAll}>View all</Text>
  </View>
);

function SignInScreen({ navigation }) {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.authContainer}>
      <View style={styles.authCard}>
        <Text style={styles.authTitle}>Sign In</Text>

        <CustomTextInput
          label="Email ID"
          placeholder="Enter your email here!"
          value={email}
          onChangeText={setEmail}
        />

        <CustomTextInput
          label="Password"
          placeholder="Enter your password here!"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotPassword')}
          style={{ alignSelf: 'flex-end', marginBottom: 18 }}
        >
          <Text style={styles.link}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.mainBtn} onPress={() => signIn(email, password)}>
          <Text style={styles.mainBtnText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>Or sign in with</Text>

        <View style={styles.socialRow}>
          <IconButton title="Google" icon="logo-google" />
          <IconButton title="Facebook" icon="logo-facebook" bg="#4267B2" color="#fff" />
        </View>

        <View style={styles.bottomTextRow}>
          <Text style={{ color: '#666' }}>Not yet a member? </Text>
          <Text style={styles.link}>Sign Up</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

function ForgotPasswordScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.authTitle}>Forgot Password</Text>
      <Text style={{ color: '#666' }}>Màn hình để trống phát triển sau</Text>
    </View>
  );
}

function BoxItem({ title, small }) {
  return (
    <View style={[styles.itemCard, small && styles.smallCard]}>
      <View style={styles.fakeImage} />
      <Text style={styles.itemTitle}>{title}</Text>
      {!small && <Text style={styles.itemSub}>By Viet Nam</Text>}
      {!small && <Text style={styles.itemPrice}>$1</Text>}
    </View>
  );
}

function HomeScreen() {
  return (
    <SafeAreaView style={styles.homeContainer}>
      <Text style={styles.homeTitle}>Explorer</Text>

      <View style={styles.searchRow}>
        <View style={styles.locationBox}>
          <Ionicons name="location-outline" size={18} color="#333" />
        </View>

        <View style={styles.searchBox}>
          <Text style={{ color: '#999' }}>Search for meals or area</Text>
          <Ionicons name="search-outline" size={18} color="#333" />
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Categories</Text>
        <Text style={styles.viewAll}>Filter</Text>
      </View>

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <BoxItem title={item} small />}
      />

      <SectionHeader title="Popular Items" />
      <FlatList
        horizontal
        data={popular}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <BoxItem title={item} />}
      />

      <SectionHeader title="Sale-off Items" />
      <FlatList
        horizontal
        data={sale}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <BoxItem title={item} />}
      />
    </SafeAreaView>
  );
}

function ProfileScreen() {
  const { signOut } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.profileContainer}>
      <View style={styles.profileHeader} />
      <View style={styles.avatar} />

      <Text style={styles.profileName}>Minh Hieu Nguyen</Text>
      <Text style={styles.profileRole}>Mobile developer</Text>
      <Text style={styles.profileBio}>
        I have above 5 years of experience in native mobile apps development,
        now i am learning React Native
      </Text>

      <TouchableOpacity style={styles.signOutBtn} onPress={signOut}>
        <Text style={styles.mainBtnText}>Sign Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitleAlign: 'center',
        tabBarActiveTintColor: '#ff6b3d',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ color, size }) => {
          const icon = route.name === 'Explorer' ? 'restaurant-outline' : 'person-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Explorer" component={HomeScreen} />
      <Tab.Screen name="Account" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }}>
      <Stack.Screen name="SignIn" component={SignInScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: 'Forgot Password' }} />
    </Stack.Navigator>
  );
}

function AppContent() {
  const { user } = useContext(AuthContext);
  return <NavigationContainer>{user ? <MainTabs /> : <AuthStack />}</NavigationContainer>;
}

export default function App() {
  const [user, setUser] = useState(null);

  const signIn = (email, password) => {
    if (email && password) setUser({ email });
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      <AppContent />
    </AuthContext.Provider>
  );
}

const styles = StyleSheet.create({
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f4f4f4',
    padding: 20,
  },
  authCard: {
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: 20,
  shadowColor: '#000',
  shadowOpacity: 0.05,
  shadowRadius: 10,
  elevation: 3,
},
  authTitle: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
    color: '#111',
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d8d8d8',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    backgroundColor: '#fff',
  },
  link: {
    color: '#f5a623',
    fontWeight: '600',
  },
  mainBtn: {
  backgroundColor: '#6C63FF',
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: 'center',
  shadowColor: '#6C63FF',
  shadowOpacity: 0.3,
  shadowRadius: 6,
  elevation: 4,
},
  mainBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  orText: {
    textAlign: 'center',
    marginVertical: 18,
    color: '#444',
    fontWeight: '600',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  socialBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialText: {
    marginLeft: 8,
    fontWeight: '600',
  },
  bottomTextRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  homeContainer: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    padding: 16,
  },
  homeTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 14,
  },
  searchRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  locationBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  searchBox: {
  flex: 1,
  height: 42,
  borderRadius: 20,
  backgroundColor: '#fff',
  paddingHorizontal: 15,
  flexDirection: 'row',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOpacity: 0.05,
  shadowRadius: 6,
  elevation: 2,
},
  sectionHeader: {
    marginTop: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },
  viewAll: {
    color: '#f5a623',
    fontWeight: '600',
  },
  itemCard: {
  width: 150,
  backgroundColor: '#fff',
  borderRadius: 16,
  padding: 10,
  marginRight: 12,
  shadowColor: '#000',
  shadowOpacity: 0.05,
  shadowRadius: 8,
  elevation: 3,
},
  smallCard: {
    width: 100,
    alignItems: 'center',
  },
  fakeImage: {
  width: '100%',
  height: 90,
  borderRadius: 12,
  backgroundColor: '#e0e0e0',
  marginBottom: 8,
},
  itemTitle: {
    fontWeight: '700',
    color: '#222',
  },
  itemSub: {
    color: '#777',
    marginTop: 2,
    fontSize: 12,
  },
  itemPrice: {
    marginTop: 6,
    fontWeight: '700',
    fontSize: 16,
  },

  profileContainer: {
    flex: 1,
    backgroundColor: '#efefef',
    alignItems: 'center',
  },
  profileHeader: {
  width: '100%',
  height: 180,
  backgroundColor: '#6C63FF',
  borderBottomLeftRadius: 30,
  borderBottomRightRadius: 30,
},
  avatar: {
  width: 120,
  height: 120,
  borderRadius: 60,
  backgroundColor: '#ddd',
  marginTop: -60,
  borderWidth: 4,
  borderColor: '#fff',
},
  profileName: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 14,
    color: '#555',
  },
  profileRole: {
    color: '#18b7ea',
    fontWeight: '600',
    marginTop: 6,
  },
  profileBio: {
    textAlign: 'center',
    color: '#666',
    paddingHorizontal: 30,
    marginTop: 14,
    lineHeight: 20,
  },
  signOutBtn: {
    marginTop: 24,
    backgroundColor: '#f5a623',
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 8,
  },
});