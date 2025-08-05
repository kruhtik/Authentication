import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // This function runs when the "Sign Up" button is pressed
  const onSignUp = async () => {
    if (!name || !address || !email || !phoneNumber || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (phoneNumber.length !== 10) {
      Alert.alert('Error', 'Phone number should be 10 digits');
      return;
    }

    // Include email here!
    const newUser = { name, email, address, phoneNumber, password };

    try {
      // 1. Get current users from local storage
      const usersJSON = await AsyncStorage.getItem('users');
      let users = usersJSON ? JSON.parse(usersJSON) : [];

      // 2. Add the new user to the array
      users.push(newUser);

      // 3. Save the updated array back to storage
      await AsyncStorage.setItem('users', JSON.stringify(users));

      Alert.alert('Success', 'Registration Successful');
      navigation.navigate('Login');
    } catch (e) {
      Alert.alert('Error', 'Failed to save user');
    }
  };

  // (Optional) Test button to show all saved users
  const showAllUsers = async () => {
    const usersJSON = await AsyncStorage.getItem('users');
    const users = usersJSON ? JSON.parse(usersJSON) : [];
    Alert.alert('All Users', JSON.stringify(users, null, 2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Address"
        value={address}
        onChangeText={setAddress}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
        maxLength={10}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />
      <Button title="Sign Up" onPress={onSignUp} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.switchText}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>

      {/* Optional: Button to show all users, only for testing */}
      <View style={{ marginTop: 16 }}>
        <Button title="Show All Users (Test)" onPress={showAllUsers} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 12, marginBottom: 12 },
  switchText: { marginTop: 16, color: '#3366ff', textAlign: 'center' },
});
